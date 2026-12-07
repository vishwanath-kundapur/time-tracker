import { useEffect, useState } from 'react';
import {
  Button, FormControl, FormLabel, HStack, Input, Modal, ModalBody, ModalCloseButton, ModalContent,
  ModalFooter, ModalHeader, ModalOverlay, SimpleGrid, Switch, Text,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { addEntry, updateEntry } from '../store/entriesSlice';
import ProjectPicker from './ProjectPicker';
import { dayKey, pad, formatShort } from '../utils/time';

const toTime = (ts) => {
  const d = new Date(ts);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const combine = (day, time) => {
  const [y, m, d] = day.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);
  return new Date(y, m - 1, d, h || 0, min || 0).getTime();
};

/** Add a manual entry (entry = null) or edit an existing one. */
export default function EntryModal({ isOpen, onClose, entry }) {
  const dispatch = useDispatch();
  const projects = useSelector((s) => s.projects);
  const [f, setF] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    const now = Date.now();
    const e = entry || { description: '', projectId: null, billable: false, start: now - 3600e3, end: now };
    setF({ description: e.description, projectId: e.projectId, billable: e.billable, day: dayKey(e.start), from: toTime(e.start), to: toTime(e.end) });
  }, [isOpen, entry]);

  const startTs = f.day ? combine(f.day, f.from) : 0;
  let endTs = f.day ? combine(f.day, f.to) : 0;
  if (endTs <= startTs) endTs += 864e5; // past midnight
  const valid = f.day && f.from && f.to;

  const save = () => {
    const data = { description: f.description, projectId: f.projectId, billable: f.billable, start: startTs, end: endTs };
    dispatch(entry ? updateEntry({ id: entry.id, ...data }) : addEntry(data));
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size={{ base: 'full', sm: 'md' }}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{entry ? 'Edit time entry' : 'Add time manually'}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={4}>
            <FormLabel>Description</FormLabel>
            <Input value={f.description || ''} onChange={(e) => setF({ ...f, description: e.target.value })} placeholder="What did you work on?" />
          </FormControl>
          <FormControl mb={4}>
            <FormLabel>Project</FormLabel>
            <ProjectPicker
              full
              value={f.projectId}
              onChange={(id) => {
                const p = projects.find((x) => x.id === id);
                setF({ ...f, projectId: id, billable: p ? p.billable : f.billable });
              }}
            />
          </FormControl>
          <SimpleGrid columns={3} spacing={3} mb={4}>
            <FormControl>
              <FormLabel>Date</FormLabel>
              <Input type="date" value={f.day || ''} onChange={(e) => setF({ ...f, day: e.target.value })} />
            </FormControl>
            <FormControl>
              <FormLabel>Start</FormLabel>
              <Input type="time" value={f.from || ''} onChange={(e) => setF({ ...f, from: e.target.value })} />
            </FormControl>
            <FormControl>
              <FormLabel>End</FormLabel>
              <Input type="time" value={f.to || ''} onChange={(e) => setF({ ...f, to: e.target.value })} />
            </FormControl>
          </SimpleGrid>
          <HStack justify="space-between">
            <FormControl display="flex" alignItems="center" w="auto">
              <Switch id="billable" isChecked={!!f.billable} onChange={(e) => setF({ ...f, billable: e.target.checked })} mr={3} />
              <FormLabel htmlFor="billable" mb={0}>Billable</FormLabel>
            </FormControl>
            {valid && <Text color="gray.500" fontSize="sm">Duration: {formatShort((endTs - startTs) / 1000)}</Text>}
          </HStack>
        </ModalBody>
        <ModalFooter gap={2}>
          <Button variant="ghost" colorScheme="gray" onClick={onClose}>Cancel</Button>
          <Button onClick={save} isDisabled={!valid}>{entry ? 'Save' : 'Add entry'}</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
