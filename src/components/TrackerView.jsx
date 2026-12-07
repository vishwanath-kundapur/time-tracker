import { useState } from 'react';
import {
  Box, Button, Flex, Heading, HStack, IconButton, Menu, MenuButton, MenuItem, MenuList, Stack, Text,
  Tooltip, useColorModeValue, useDisclosure,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import TimerBar from './TimerBar';
import EntryModal from './EntryModal';
import { Dot } from './ProjectPicker';
import { DollarIcon, MoreIcon, PlayIcon, PlusIcon } from './Icons';
import { removeEntry } from '../store/entriesSlice';
import { continueEntry } from '../store/timerSlice';
import { useProjectMap } from '../hooks';
import { dayKey, dayLabel, durationOf, formatClock, formatShort, timeOfDay } from '../utils/time';

function EntryRow({ e, project, onEdit }) {
  const dispatch = useDispatch();
  const hover = useColorModeValue('gray.50', 'whiteAlpha.50');
  return (
    <Flex
      align={{ base: 'flex-start', md: 'center' }}
      direction={{ base: 'column', md: 'row' }}
      gap={{ base: 1, md: 4 }}
      px={4}
      py={3}
      _hover={{ bg: hover }}
      borderTop="1px solid"
      borderColor={useColorModeValue('gray.100', 'whiteAlpha.100')}
    >
      <Box flex="1" minW={0} cursor="pointer" onClick={onEdit}>
        <Text fontWeight={500} noOfLines={1} color={e.description ? undefined : 'gray.400'}>
          {e.description || 'Add description'}
        </Text>
        {project ? (
          <HStack spacing={2} mt={0.5}>
            <Dot color={project.color} size={2} />
            <Text fontSize="sm" color={project.color} fontWeight={500}>{project.name}</Text>
            {project.client && <Text fontSize="sm" color="gray.500">· {project.client}</Text>}
          </HStack>
        ) : (
          <Text fontSize="sm" color="gray.400" mt={0.5}>No project</Text>
        )}
      </Box>
      <HStack spacing={{ base: 2, md: 4 }} w={{ base: 'full', md: 'auto' }} justify="space-between">
        <DollarIcon boxSize={4} color={e.billable ? 'brand.500' : 'gray.300'} aria-label={e.billable ? 'Billable' : 'Non-billable'} />
        <Text fontSize="sm" color="gray.500" display={{ base: 'none', sm: 'block' }} minW="140px" textAlign="center">
          {timeOfDay(e.start)} – {timeOfDay(e.end)}
        </Text>
        <Text fontFamily="mono" fontWeight={600} minW="80px" textAlign="right">{formatClock(durationOf(e))}</Text>
        <HStack spacing={0}>
          <Tooltip label="Continue this entry">
            <IconButton aria-label="Continue" size="sm" variant="ghost" colorScheme="gray" icon={<PlayIcon boxSize={3} />} onClick={() => dispatch(continueEntry(e))} />
          </Tooltip>
          <Menu placement="bottom-end">
            <MenuButton as={IconButton} aria-label="More actions" size="sm" variant="ghost" colorScheme="gray" icon={<MoreIcon boxSize={4} />} />
            <MenuList>
              <MenuItem onClick={onEdit}>Edit</MenuItem>
              <MenuItem color="red.500" onClick={() => dispatch(removeEntry(e.id))}>Delete</MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </HStack>
    </Flex>
  );
}

export default function TrackerView() {
  const entries = useSelector((s) => s.entries);
  const pm = useProjectMap();
  const modal = useDisclosure();
  const [editing, setEditing] = useState(null);
  const card = useColorModeValue('white', '#171b24');
  const border = useColorModeValue('gray.200', 'whiteAlpha.200');
  const head = useColorModeValue('gray.50', 'whiteAlpha.50');

  const groups = [];
  entries.forEach((e) => {
    const k = dayKey(e.start);
    let g = groups[groups.length - 1];
    if (!g || g.key !== k) groups.push((g = { key: k, items: [], total: 0 }));
    g.items.push(e);
    g.total += durationOf(e);
  });

  const open = (e) => {
    setEditing(e);
    modal.onOpen();
  };

  return (
    <Stack spacing={6}>
      <TimerBar />
      <Flex justify="space-between" align="center">
        <Heading size="md">Time entries</Heading>
        <Button size="sm" variant="outline" leftIcon={<PlusIcon boxSize={3.5} />} onClick={() => open(null)}>
          Add manually
        </Button>
      </Flex>
      {groups.length === 0 && (
        <Box textAlign="center" py={16} color="gray.500" bg={card} borderRadius="xl" border="1px solid" borderColor={border}>
          <Text fontWeight={600} mb={1}>No time tracked yet</Text>
          <Text fontSize="sm">Type what you're working on above and press Start.</Text>
        </Box>
      )}
      {groups.map((g) => (
        <Box key={g.key} bg={card} borderRadius="xl" border="1px solid" borderColor={border} overflow="hidden">
          <Flex justify="space-between" px={4} py={2.5} bg={head}>
            <Text fontWeight={600} fontSize="sm">{dayLabel(g.key)}</Text>
            <Text fontSize="sm" color="gray.500">Total: <b>{formatShort(g.total)}</b></Text>
          </Flex>
          {g.items.map((e) => (
            <EntryRow key={e.id} e={e} project={pm[e.projectId]} onEdit={() => open(e)} />
          ))}
        </Box>
      ))}
      <EntryModal isOpen={modal.isOpen} onClose={modal.onClose} entry={editing} />
    </Stack>
  );
}
