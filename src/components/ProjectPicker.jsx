import { Box, Button, HStack, Menu, MenuButton, MenuDivider, MenuItem, MenuList, Text } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { FolderIcon } from './Icons';

export const Dot = ({ color, size = 2.5 }) => <Box w={size} h={size} borderRadius="full" bg={color || 'gray.400'} flex="none" />;

/** Dropdown to choose a project (or none). */
export default function ProjectPicker({ value, onChange, size = 'md', full = false }) {
  const projects = useSelector((s) => s.projects);
  const current = projects.find((p) => p.id === value);
  return (
    <Menu placement="bottom-end">
      <MenuButton as={Button} variant="ghost" colorScheme="gray" size={size} w={full ? 'full' : 'auto'} px={3} aria-label="Choose project">
        {current ? (
          <HStack spacing={2} maxW="200px">
            <Dot color={current.color} />
            <Text noOfLines={1} color={current.color} fontWeight={600}>{current.name}</Text>
          </HStack>
        ) : (
          <HStack spacing={2} color="brand.500">
            <FolderIcon boxSize={4} />
            <Text>Project</Text>
          </HStack>
        )}
      </MenuButton>
      <MenuList maxH="320px" overflowY="auto" zIndex={20}>
        <MenuItem onClick={() => onChange(null)}>No project</MenuItem>
        <MenuDivider />
        {projects.map((p) => (
          <MenuItem key={p.id} onClick={() => onChange(p.id)}>
            <HStack spacing={3}>
              <Dot color={p.color} />
              <Box>
                <Text fontWeight={500}>{p.name}</Text>
                {p.client && <Text fontSize="xs" color="gray.500">{p.client}</Text>}
              </Box>
            </HStack>
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}
