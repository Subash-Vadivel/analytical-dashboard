import { useState, useCallback } from 'react';
import { Box, Flex, Text } from '@sparrowengg/twigs-react';
import { parseFileLocally } from '../../useDataSources';
import type { ParsedFileData } from '../../../../types';

interface FileUploadStepProps {
  onFileSelect: (file: File, data: ParsedFileData) => void;
}

export const FileUploadStep = ({ onFileSelect }: FileUploadStepProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    const validTypes = [
      'text/csv',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
    ];
    const validExtensions = ['.csv', '.xlsx', '.xls'];

    const hasValidExtension = validExtensions.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!validTypes.includes(file.type) && !hasValidExtension) {
      setError('Please upload a CSV or XLSX file');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const parsedData = await parseFileLocally(file);
      
      if (parsedData.rowCount === 0) {
        setError('The file appears to be empty');
        return;
      }

      onFileSelect(file, parsedData);
    } catch (err) {
      setError('Failed to parse the file. Please check the format.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [onFileSelect]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  return (
    <Box>
      <Box
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        css={{
          border: `2px dashed ${isDragging ? '$primary500' : '$neutral300'}`,
          borderRadius: '$lg',
          padding: '$10',
          textAlign: 'center',
          backgroundColor: isDragging ? '$primary50' : '$neutral50',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
        }}
      >
        {isLoading ? (
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap="$4"
          >
            <Text css={{ fontSize: '48px' }}>⏳</Text>
            <Text css={{ color: '$neutral600' }}>Parsing file...</Text>
          </Flex>
        ) : (
          <label style={{ cursor: 'pointer', display: 'block' }}>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleInputChange}
              style={{ display: 'none' }}
            />
            <Flex
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              gap="$3"
            >
              <Text css={{ fontSize: '48px' }}>📄</Text>
              <Text css={{ fontSize: '$lg', fontWeight: '$medium', color: '$neutral700' }}>
                Drop your file here or click to browse
              </Text>
              <Text css={{ fontSize: '$sm', color: '$neutral500' }}>
                Supports CSV and XLSX files
              </Text>
            </Flex>
          </label>
        )}
      </Box>

      {error && (
        <Text
          css={{
            color: '$negative500',
            fontSize: '$sm',
            marginTop: '$3',
            textAlign: 'center',
          }}
        >
          {error}
        </Text>
      )}
    </Box>
  );
};

export default FileUploadStep;
