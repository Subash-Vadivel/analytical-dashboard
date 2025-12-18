import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Box,
  Flex,
} from '@sparrowengg/twigs-react';
import { FileUploadStep } from './FileUploadStep';
import { DataPreviewStep } from './DataPreviewStep';
import { TypeMappingStep } from './TypeMappingStep';
import type { ColumnSchema, ParsedFileData } from '../../../../types';
import { useAppDispatch } from '../../../../app/hooks';
import { addDataSource } from '../../dataSourcesSlice';

interface UploadWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type WizardStep = 'upload' | 'preview' | 'mapping';

export const UploadWizardModal = ({ isOpen, onClose }: UploadWizardModalProps) => {
  const dispatch = useAppDispatch();
  const [step, setStep] = useState<WizardStep>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedFileData | null>(null);
  const [columns, setColumns] = useState<ColumnSchema[]>([]);
  const [dataSourceName, setDataSourceName] = useState('');

  const handleFileSelect = (selectedFile: File, data: ParsedFileData) => {
    setFile(selectedFile);
    setParsedData(data);
    setColumns(data.columns);
    setDataSourceName(selectedFile.name.replace(/\.(csv|xlsx)$/i, ''));
    setStep('preview');
  };

  const handlePreviewConfirm = () => {
    setStep('mapping');
  };

  const handleColumnTypeChange = (columnName: string, newType: ColumnSchema['type']) => {
    setColumns((prev) =>
      prev.map((col) => (col.name === columnName ? { ...col, type: newType } : col))
    );
  };

  const handleComplete = () => {
    if (!parsedData || !file) return;

    const fileType = file.name.endsWith('.csv') ? 'csv' : 'xlsx';
    
    const newDataSource = {
      id: `ds-${Date.now()}`,
      name: dataSourceName,
      fileName: file.name,
      fileType: fileType as 'csv' | 'xlsx',
      columns,
      rowCount: parsedData.rowCount,
      data: parsedData.data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    dispatch(addDataSource(newDataSource));
    handleClose();
  };

  const handleClose = () => {
    setStep('upload');
    setFile(null);
    setParsedData(null);
    setColumns([]);
    setDataSourceName('');
    onClose();
  };

  const stepTitles: Record<WizardStep, string> = {
    upload: 'Upload Data Source',
    preview: 'Preview Data',
    mapping: 'Configure Column Types',
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        css={{
          maxWidth: step === 'upload' ? '500px' : '900px',
          maxHeight: '80vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <DialogTitle>{stepTitles[step]}</DialogTitle>

        {/* Progress indicator */}
        <Flex gap="$2" css={{ marginBottom: '$4' }}>
          {(['upload', 'preview', 'mapping'] as WizardStep[]).map((s, index) => (
            <Box
              key={s}
              css={{
                flex: 1,
                height: '4px',
                borderRadius: '$full',
                backgroundColor: step === s || index < ['upload', 'preview', 'mapping'].indexOf(step)
                  ? '$primary500'
                  : '$neutral200',
                transition: 'background-color 0.2s',
              }}
            />
          ))}
        </Flex>

        <Box css={{ flex: 1, overflow: 'auto' }}>
          {step === 'upload' && <FileUploadStep onFileSelect={handleFileSelect} />}
          
          {step === 'preview' && parsedData && (
            <DataPreviewStep
              data={parsedData.data.slice(0, 10)}
              columns={columns}
              totalRows={parsedData.rowCount}
              onBack={() => setStep('upload')}
              onConfirm={handlePreviewConfirm}
            />
          )}
          
          {step === 'mapping' && (
            <TypeMappingStep
              columns={columns}
              sampleData={parsedData?.data.slice(0, 5) || []}
              dataSourceName={dataSourceName}
              onNameChange={setDataSourceName}
              onTypeChange={handleColumnTypeChange}
              onBack={() => setStep('preview')}
              onComplete={handleComplete}
            />
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default UploadWizardModal;
