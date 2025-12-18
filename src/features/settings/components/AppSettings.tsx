import { Box, Flex, Text } from '@sparrowengg/twigs-react';
import { useSettings } from '../useSettings';
import type { ThemeMode } from '../settingsSlice';

export const AppSettings = () => {
  const { theme, setTheme } = useSettings();

  const themes: { value: ThemeMode; label: string }[] = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ];

  return (
    <Box>
      <Box css={{ maxWidth: '400px' }}>
        <Box css={{ marginBottom: '$6' }}>
          <Text css={{ fontSize: '$sm', fontWeight: '$medium', marginBottom: '$2' }}>
            Theme
          </Text>
          <Flex gap="$2">
            {themes.map((t) => (
              <Box
                key={t.value}
                onClick={() => setTheme(t.value)}
                css={{
                  padding: '$3 $4',
                  borderRadius: '$md',
                  border: theme === t.value ? '2px solid $primary500' : '1px solid $neutral300',
                  backgroundColor: theme === t.value ? '$primary50' : '$white900',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '$primary400',
                  },
                }}
              >
                <Text
                  css={{
                    fontSize: '$sm',
                    fontWeight: theme === t.value ? '$medium' : '$normal',
                    color: theme === t.value ? '$primary700' : '$neutral700',
                  }}
                >
                  {t.label}
                </Text>
              </Box>
            ))}
          </Flex>
        </Box>

        <Box>
          <Text css={{ fontSize: '$lg', fontWeight: '$semibold', marginBottom: '$3' }}>
            About
          </Text>
          <Text css={{ color: '$neutral600', marginBottom: '$2' }}>
            LineBoy Analytics Platform
          </Text>
          <Text css={{ fontSize: '$sm', color: '$neutral500' }}>Version 1.0.0</Text>
        </Box>
      </Box>
    </Box>
  );
};

export default AppSettings;

