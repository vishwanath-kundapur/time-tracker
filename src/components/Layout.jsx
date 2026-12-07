import {
  Box, Button, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerOverlay, Flex, HStack, IconButton,
  Stack, Text, useColorMode, useColorModeValue, useDisclosure,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { setView } from '../store/uiSlice';
import { resetDemo } from '../store';
import { useNow } from '../hooks';
import { formatClock } from '../utils/time';
import { ChartIcon, ClockIcon, FolderIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

const NAV = [
  { id: 'tracker', label: 'Time tracker', icon: ClockIcon },
  { id: 'dashboard', label: 'Dashboard', icon: ChartIcon },
  { id: 'projects', label: 'Projects', icon: FolderIcon },
];

const Logo = () => (
  <HStack spacing={2}>
    <Box w={7} h={7} borderRadius="full" bg="brand.500" display="grid" placeItems="center">
      <ClockIcon boxSize={4} color="white" />
    </Box>
    <Text fontWeight={800} fontSize="lg" letterSpacing="-0.02em">tempo</Text>
  </HStack>
);

function Nav({ onPick }) {
  const dispatch = useDispatch();
  const view = useSelector((s) => s.ui.view);
  const active = useColorModeValue('brand.50', 'whiteAlpha.100');
  return (
    <Stack spacing={1} as="nav" aria-label="Main">
      {NAV.map((n) => (
        <Button
          key={n.id}
          justifyContent="flex-start"
          variant="ghost"
          colorScheme="gray"
          leftIcon={<n.icon boxSize={5} />}
          bg={view === n.id ? active : 'transparent'}
          color={view === n.id ? 'brand.500' : undefined}
          aria-current={view === n.id ? 'page' : undefined}
          onClick={() => {
            dispatch(setView(n.id));
            onPick && onPick();
          }}
        >
          {n.label}
        </Button>
      ))}
    </Stack>
  );
}

function Footer() {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Stack spacing={2}>
      <Button size="sm" variant="ghost" colorScheme="gray" justifyContent="flex-start"
        leftIcon={colorMode === 'dark' ? <SunIcon boxSize={4} /> : <MoonIcon boxSize={4} />} onClick={toggleColorMode}>
        {colorMode === 'dark' ? 'Light mode' : 'Dark mode'}
      </Button>
      <Button size="sm" variant="ghost" colorScheme="gray" justifyContent="flex-start" onClick={resetDemo}>
        Reset demo data
      </Button>
    </Stack>
  );
}

/** Small running-timer pill shown in the mobile header. */
function RunningPill() {
  const t = useSelector((s) => s.timer);
  const now = useNow(t.running);
  if (!t.running) return null;
  return (
    <HStack spacing={2} px={3} py={1} borderRadius="full" bg="red.500" color="white" fontSize="sm" fontFamily="mono">
      <Box w={2} h={2} borderRadius="full" bg="white" />
      <Text>{formatClock((now - t.startedAt) / 1000)}</Text>
    </HStack>
  );
}

export default function Layout({ children }) {
  const drawer = useDisclosure();
  const side = useColorModeValue('white', '#141821');
  const border = useColorModeValue('gray.200', 'whiteAlpha.200');
  return (
    <Flex minH="100vh">
      <Flex as="aside" display={{ base: 'none', lg: 'flex' }} direction="column" justify="space-between" w="240px" flex="none"
        bg={side} borderRight="1px solid" borderColor={border} p={5} position="sticky" top={0} h="100vh">
        <Stack spacing={8}>
          <Logo />
          <Nav />
        </Stack>
        <Footer />
      </Flex>

      <Box flex="1" minW={0}>
        <Flex display={{ base: 'flex', lg: 'none' }} align="center" justify="space-between" px={4} py={3} bg={side}
          borderBottom="1px solid" borderColor={border} position="sticky" top={0} zIndex={10}>
          <HStack spacing={2}>
            <IconButton aria-label="Open menu" icon={<MenuIcon boxSize={5} />} variant="ghost" colorScheme="gray" onClick={drawer.onOpen} />
            <Logo />
          </HStack>
          <RunningPill />
        </Flex>
        <Box maxW="1100px" mx="auto" px={{ base: 4, md: 8 }} py={{ base: 5, md: 8 }}>
          {children}
        </Box>
      </Box>

      <Drawer isOpen={drawer.isOpen} onClose={drawer.onClose} placement="left">
        <DrawerOverlay />
        <DrawerContent maxW="260px">
          <DrawerCloseButton />
          <DrawerBody py={5} display="flex" flexDirection="column" justifyContent="space-between">
            <Stack spacing={8}>
              <Logo />
              <Nav onPick={drawer.onClose} />
            </Stack>
            <Footer />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Flex>
  );
}
