import { useState } from 'react';
import { Box, Button, ButtonGroup, Flex, Heading, HStack, SimpleGrid, Stack, Text, Tooltip, useColorModeValue } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { useProjectMap } from '../hooks';
import { durationOf, formatShort, startOfWeek } from '../utils/time';
import { Dot } from './ProjectPicker';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function Stat({ label, value, sub }) {
  return (
    <Box bg={useColorModeValue('white', '#171b24')} border="1px solid" borderColor={useColorModeValue('gray.200', 'whiteAlpha.200')} borderRadius="xl" p={5}>
      <Text fontSize="sm" color="gray.500">{label}</Text>
      <Text fontSize="2xl" fontWeight={700} mt={1}>{value}</Text>
      {sub && <Text fontSize="xs" color="gray.500" mt={1}>{sub}</Text>}
    </Box>
  );
}

export default function DashboardView() {
  const entries = useSelector((s) => s.entries);
  const pm = useProjectMap();
  const [offset, setOffset] = useState(0); // 0 = this week, -1 = last week
  const card = useColorModeValue('white', '#171b24');
  const border = useColorModeValue('gray.200', 'whiteAlpha.200');
  const track = useColorModeValue('gray.100', 'whiteAlpha.100');

  const from = startOfWeek() + offset * 7 * 864e5;
  const to = from + 7 * 864e5;
  const week = entries.filter((e) => e.start >= from && e.start < to);

  const perDay = DAYS.map(() => ({ total: 0, byProject: {} }));
  const perProject = {};
  let total = 0;
  let billable = 0;
  let earnings = 0;
  week.forEach((e) => {
    const d = durationOf(e);
    const i = Math.floor((e.start - from) / 864e5);
    const pid = e.projectId || 'none';
    perDay[i].total += d;
    perDay[i].byProject[pid] = (perDay[i].byProject[pid] || 0) + d;
    perProject[pid] = (perProject[pid] || 0) + d;
    total += d;
    if (e.billable) {
      billable += d;
      earnings += (d / 3600) * ((pm[e.projectId] && pm[e.projectId].rate) || 0);
    }
  });
  const max = Math.max(3600 * 4, ...perDay.map((d) => d.total));
  const ranked = Object.entries(perProject).sort((a, b) => b[1] - a[1]);
  const top = ranked[0] && (pm[ranked[0][0]] ? pm[ranked[0][0]].name : 'No project');
  const color = (pid) => (pm[pid] ? pm[pid].color : '#a0aec0');
  const range = `${new Date(from).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })} – ${new Date(to - 1).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}`;

  return (
    <Stack spacing={6}>
      <Flex justify="space-between" align={{ base: 'flex-start', sm: 'center' }} direction={{ base: 'column', sm: 'row' }} gap={3}>
        <Box>
          <Heading size="md">Dashboard</Heading>
          <Text color="gray.500" fontSize="sm">{range}</Text>
        </Box>
        <ButtonGroup size="sm" isAttached variant="outline">
          <Button onClick={() => setOffset(-1)} isActive={offset === -1}>Last week</Button>
          <Button onClick={() => setOffset(0)} isActive={offset === 0}>This week</Button>
        </ButtonGroup>
      </Flex>

      <SimpleGrid columns={{ base: 2, lg: 4 }} spacing={4}>
        <Stat label="Total time" value={formatShort(total)} sub={`${week.length} ${week.length === 1 ? "entry" : "entries"}`} />
        <Stat label="Billable" value={formatShort(billable)} sub={total ? `${Math.round((billable / total) * 100)}% of total` : '—'} />
        <Stat label="Earnings" value={`$${earnings.toFixed(0)}`} sub="from project rates" />
        <Stat label="Top project" value={top || '—'} sub={ranked[0] ? formatShort(ranked[0][1]) : ''} />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={4}>
        <Box gridColumn={{ lg: 'span 2' }} bg={card} border="1px solid" borderColor={border} borderRadius="xl" p={5}>
          <Text fontWeight={600} mb={4}>Hours per day</Text>
          <Flex h="220px" align="flex-end" gap={{ base: 2, md: 4 }} role="img" aria-label="Bar chart of tracked hours per day">
            {perDay.map((d, i) => (
              <Flex key={DAYS[i]} direction="column" align="center" flex="1" h="full" justify="flex-end" gap={2}>
                <Text fontSize="xs" color="gray.500">{d.total ? formatShort(d.total) : ''}</Text>
                <Tooltip label={d.total ? `${DAYS[i]}: ${formatShort(d.total)}` : `${DAYS[i]}: nothing tracked`}>
                  <Flex direction="column-reverse" w="full" maxW="48px" h={`${(d.total / max) * 170}px`} minH="3px" borderRadius="md" overflow="hidden" bg={track}>
                    {Object.entries(d.byProject).map(([pid, s]) => (
                      <Box key={pid} h={`${(s / d.total) * 100}%`} bg={color(pid)} />
                    ))}
                  </Flex>
                </Tooltip>
                <Text fontSize="xs" fontWeight={600} color="gray.500">{DAYS[i]}</Text>
              </Flex>
            ))}
          </Flex>
        </Box>

        <Box bg={card} border="1px solid" borderColor={border} borderRadius="xl" p={5}>
          <Text fontWeight={600} mb={4}>By project</Text>
          {ranked.length === 0 && <Text color="gray.500" fontSize="sm">Nothing tracked this week.</Text>}
          <Stack spacing={4}>
            {ranked.map(([pid, s]) => (
              <Box key={pid}>
                <HStack justify="space-between" mb={1.5}>
                  <HStack spacing={2} minW={0}>
                    <Dot color={color(pid)} />
                    <Text fontSize="sm" noOfLines={1}>{pm[pid] ? pm[pid].name : 'No project'}</Text>
                  </HStack>
                  <Text fontSize="sm" fontWeight={600} flex="none">{formatShort(s)}</Text>
                </HStack>
                <Box h="6px" bg={track} borderRadius="full" overflow="hidden">
                  <Box h="full" w={`${(s / total) * 100}%`} bg={color(pid)} borderRadius="full" />
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
      </SimpleGrid>
    </Stack>
  );
}
