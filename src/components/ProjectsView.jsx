import { useEffect, useState } from 'react';
import {
  Box, Button, Flex, FormControl, FormLabel, Heading, HStack, IconButton, Input, Menu, MenuButton, MenuItem,
  MenuList, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay,
  NumberInput, NumberInputField, SimpleGrid, Switch, Text, useColorModeValue, useDisclosure,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { addProject, removeProject, updateProject } from '../store/projectsSlice';
import { durationOf, formatShort } from '../utils/time';
import { Dot } from './ProjectPicker';
import { MoreIcon, PlusIcon } from './Icons';

const COLORS = ['#e8672c', '#2c6be7', '#2fa57a', '#8b5cf6', '#e0447c', '#d69e2e', '#0ea5b7', '#64748b'];

function ProjectModal({ isOpen, onClose, project }) {
  const dispatch = useDispatch();
  const [f, setF] = useState(null);
  useEffect(() => {
    if (isOpen) setF(project ? { ...project } : { name: '', client: '', color: COLORS[0], billable: true, rate: 0 });
  }, [isOpen, project]);
  const save = () => {
    const data = { ...f, name: f.name.trim(), rate: Number(f.rate) || 0 };
    dispatch(project ? updateProject(data) : addProject(data));
    onClose();
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size={{ base: 'full', sm: 'md' }}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{project ? 'Edit project' : 'New project'}</ModalHeader>
        <ModalCloseButton />
        {f && (
          <ModalBody>
            <FormControl mb={4} isRequired>
              <FormLabel>Project name</FormLabel>
              <Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Website redesign" autoFocus />
            </FormControl>
            <FormControl mb={4}>
              <FormLabel>Client</FormLabel>
              <Input value={f.client} onChange={(e) => setF({ ...f, client: e.target.value })} placeholder="Optional" />
            </FormControl>
            <FormControl mb={4}>
              <FormLabel>Colour</FormLabel>
              <HStack spacing={2}>
                {COLORS.map((c) => (
                  <Box
                    key={c} as="button" type="button" aria-label={`Colour ${c}`} w={7} h={7} borderRadius="full" bg={c}
                    outline={f.color === c ? '3px solid' : 'none'} outlineColor="gray.300" outlineOffset="2px"
                    onClick={() => setF({ ...f, color: c })}
                  />
                ))}
              </HStack>
            </FormControl>
            <SimpleGrid columns={2} spacing={4} alignItems="end">
              <FormControl display="flex" alignItems="center">
                <Switch id="pbill" isChecked={f.billable} onChange={(e) => setF({ ...f, billable: e.target.checked })} mr={3} />
                <FormLabel htmlFor="pbill" mb={0}>Billable</FormLabel>
              </FormControl>
              <FormControl isDisabled={!f.billable}>
                <FormLabel>Hourly rate ($)</FormLabel>
                <NumberInput min={0} value={f.rate} onChange={(v) => setF({ ...f, rate: v })}>
                  <NumberInputField />
                </NumberInput>
              </FormControl>
            </SimpleGrid>
          </ModalBody>
        )}
        <ModalFooter gap={2}>
          <Button variant="ghost" colorScheme="gray" onClick={onClose}>Cancel</Button>
          <Button onClick={save} isDisabled={!f || !f.name.trim()}>{project ? 'Save' : 'Create project'}</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

export default function ProjectsView() {
  const dispatch = useDispatch();
  const projects = useSelector((s) => s.projects);
  const entries = useSelector((s) => s.entries);
  const modal = useDisclosure();
  const [editing, setEditing] = useState(null);
  const card = useColorModeValue('white', '#171b24');
  const border = useColorModeValue('gray.200', 'whiteAlpha.200');

  const totals = {};
  entries.forEach((e) => {
    if (e.projectId) totals[e.projectId] = (totals[e.projectId] || 0) + durationOf(e);
  });
  const open = (p) => {
    setEditing(p);
    modal.onOpen();
  };

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="md">Projects</Heading>
        <Button size="sm" leftIcon={<PlusIcon boxSize={3.5} />} onClick={() => open(null)}>New project</Button>
      </Flex>
      <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={4}>
        {projects.map((p) => (
          <Box key={p.id} bg={card} border="1px solid" borderColor={border} borderRadius="xl" p={5} borderTop="4px solid" borderTopColor={p.color}>
            <Flex justify="space-between" align="flex-start">
              <Box minW={0}>
                <HStack spacing={2}>
                  <Dot color={p.color} />
                  <Text fontWeight={600} noOfLines={1}>{p.name}</Text>
                </HStack>
                <Text fontSize="sm" color="gray.500" mt={1}>{p.client || 'No client'}</Text>
              </Box>
              <Menu placement="bottom-end">
                <MenuButton as={IconButton} aria-label="Project actions" size="sm" variant="ghost" colorScheme="gray" icon={<MoreIcon boxSize={4} />} />
                <MenuList>
                  <MenuItem onClick={() => open(p)}>Edit</MenuItem>
                  <MenuItem color="red.500" onClick={() => dispatch(removeProject(p.id))}>Delete</MenuItem>
                </MenuList>
              </Menu>
            </Flex>
            <Flex justify="space-between" mt={5} fontSize="sm">
              <Box>
                <Text color="gray.500">Tracked</Text>
                <Text fontWeight={700} fontSize="lg">{formatShort(totals[p.id] || 0)}</Text>
              </Box>
              <Box textAlign="right">
                <Text color="gray.500">{p.billable ? 'Rate' : 'Billing'}</Text>
                <Text fontWeight={700} fontSize="lg">{p.billable ? `$${p.rate}/h` : 'Non-billable'}</Text>
              </Box>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
      <ProjectModal isOpen={modal.isOpen} onClose={modal.onClose} project={editing} />
    </Box>
  );
}
