import { Box, Button, Flex, HStack, IconButton, Input, Text, Tooltip, useColorModeValue } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { setDraft, start, stopTimer } from '../store/timerSlice';
import { useNow } from '../hooks';
import { formatClock } from '../utils/time';
import ProjectPicker from './ProjectPicker';
import { DollarIcon, PlayIcon, StopIcon } from './Icons';

export default function TimerBar() {
  const dispatch = useDispatch();
  const t = useSelector((s) => s.timer);
  const projects = useSelector((s) => s.projects);
  const now = useNow(t.running);
  const elapsed = t.running ? (now - t.startedAt) / 1000 : 0;
  const bg = useColorModeValue('white', '#171b24');
  const border = useColorModeValue('gray.200', 'whiteAlpha.200');

  const pickProject = (id) => {
    const p = projects.find((x) => x.id === id);
    dispatch(setDraft({ projectId: id, billable: p ? p.billable : t.billable }));
  };
  const toggle = () => (t.running ? dispatch(stopTimer()) : dispatch(start()));

  return (
    <Box bg={bg} border="1px solid" borderColor={border} borderRadius="xl" p={{ base: 3, md: 2 }} pl={{ md: 4 }} boxShadow="sm">
      <Flex direction={{ base: 'column', md: 'row' }} align={{ md: 'center' }} gap={2}>
        <Input
          variant="unstyled"
          placeholder="What are you working on?"
          value={t.description}
          onChange={(e) => dispatch(setDraft({ description: e.target.value }))}
          onKeyDown={(e) => e.key === 'Enter' && toggle()}
          fontSize="md"
          px={{ base: 1, md: 0 }}
          py={2}
          aria-label="Description"
        />
        <HStack spacing={1} justify="space-between" flex="none">
          <HStack spacing={0}>
            <ProjectPicker value={t.projectId} onChange={pickProject} />
            <Tooltip label={t.billable ? 'Billable' : 'Non-billable'}>
              <IconButton
                aria-label="Toggle billable"
                aria-pressed={t.billable}
                icon={<DollarIcon boxSize={4} />}
                variant="ghost"
                colorScheme={t.billable ? 'brand' : 'gray'}
                color={t.billable ? 'brand.500' : 'gray.400'}
                onClick={() => dispatch(setDraft({ billable: !t.billable }))}
              />
            </Tooltip>
          </HStack>
          <HStack spacing={{ base: 2, md: 3 }}>
            <Text fontFamily="mono" fontSize={{ base: "md", md: "lg" }} fontWeight={600} textAlign="right" aria-live="off">
              {formatClock(elapsed)}
            </Text>
            <Button
              onClick={toggle}
              colorScheme={t.running ? 'red' : 'brand'}
              leftIcon={t.running ? <StopIcon boxSize={3.5} /> : <PlayIcon boxSize={3.5} />}
              minW={{ base: "84px", md: "104px" }}
            >
              {t.running ? 'Stop' : 'Start'}
            </Button>
          </HStack>
        </HStack>
      </Flex>
    </Box>
  );
}
