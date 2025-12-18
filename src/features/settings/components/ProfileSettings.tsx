import { useState } from 'react';
import { Box, Flex, Text, Button, FormInput, Avatar } from '@sparrowengg/twigs-react';
import { useAppSelector } from '../../../app/hooks';

export const ProfileSettings = () => {
  const user = useAppSelector((state) => state.auth.user);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    // In a real app, this would call an API
    setIsEditing(false);
  };

  return (
    <Box>
      <Flex alignItems="center" gap="$6" css={{ marginBottom: '$6' }}>
        <Avatar
          size="xl"
          src={user?.avatar}
          name={user?.name || 'User'}
        />
        <Box>
          <Text css={{ fontSize: '$xl', fontWeight: '$semibold' }}>
            {user?.name || 'User'}
          </Text>
          <Text css={{ color: '$neutral600' }}>{user?.email}</Text>
        </Box>
      </Flex>

      <Box css={{ maxWidth: '400px' }}>
        <Flex flexDirection="column" gap="$4">
          <FormInput
            label="Name"
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            disabled={!isEditing}
          />

          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            disabled={!isEditing}
          />

          <Flex gap="$3" css={{ marginTop: '$2' }}>
            {isEditing ? (
              <>
                <Button onClick={handleSave}>Save Changes</Button>
                <Button variant="secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button variant="secondary" onClick={() => setIsEditing(true)}>
                Edit Profile
              </Button>
            )}
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};

export default ProfileSettings;
