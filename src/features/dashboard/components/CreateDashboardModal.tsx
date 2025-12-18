import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Box,
  Flex,
  Button,
  FormInput,
  Textarea,
} from '@sparrowengg/twigs-react';
import { useAppDispatch } from '../../../app/hooks';
import { addDashboard } from '../dashboardSlice';

interface CreateDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateDashboardModal = ({ isOpen, onClose }: CreateDashboardModalProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (!name.trim()) return;

    const newDashboard = {
      id: `dash-${Date.now()}`,
      name: name.trim(),
      description: description.trim() || undefined,
      widgets: [],
      layouts: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    dispatch(addDashboard(newDashboard));
    handleClose();
    navigate(`/dashboard/${newDashboard.id}`);
  };

  const handleClose = () => {
    setName('');
    setDescription('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent css={{ maxWidth: '450px' }}>
        <DialogTitle>Create New Dashboard</DialogTitle>

        <Box css={{ marginTop: '$4' }}>
          <Flex flexDirection="column" gap="$4">
            <FormInput
              label="Dashboard Name"
              placeholder="Enter dashboard name"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
              required
            />

            <Box>
              <label
                style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: 500,
                  marginBottom: '8px',
                }}
              >
                Description (optional)
              </label>
              <Textarea
                placeholder="Enter a description for this dashboard"
                value={description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                rows={3}
              />
            </Box>
          </Flex>

          <Flex justifyContent="flex-end" gap="$3" css={{ marginTop: '$6' }}>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!name.trim()}>
              Create Dashboard
            </Button>
          </Flex>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDashboardModal;
