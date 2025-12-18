import { useState } from 'react';
import { Box, Heading, Text, Tabs, TabsList, TabsTrigger, TabsContent } from '@sparrowengg/twigs-react';
import { ProfileSettings } from '../features/settings/components/ProfileSettings';
import { AppSettings } from '../features/settings/components/AppSettings';

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <Box>
      <Box css={{ marginBottom: '$6' }}>
        <Heading size="h3">Settings</Heading>
        <Text css={{ color: '$neutral600', marginTop: '$1' }}>
          Manage your account and application preferences
        </Text>
      </Box>

      <Box
        css={{
          backgroundColor: '$white900',
          borderRadius: '$lg',
          border: '1px solid $neutral200',
          padding: '$6',
        }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList css={{ marginBottom: '$6' }}>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <ProfileSettings />
          </TabsContent>

          <TabsContent value="preferences">
            <AppSettings />
          </TabsContent>
        </Tabs>
      </Box>
    </Box>
  );
};

export default SettingsPage;
