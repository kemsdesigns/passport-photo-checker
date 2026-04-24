import { useState, useRef } from 'react';
import { UploadCloud, RefreshCw } from 'lucide-react';

interface UploadProps {
  onCheckPhoto: (file: File) => void;
  loading: boolean;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const Upload: React.FC<UploadProps> = ({ onCheckPhoto, loading }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (selectedFile: File) => {
    setError(null);
    
    // Basic file validation
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('Please upload a valid image file (JPG or PNG).');
      return;
    }
    
    if (selectedFile.size > MAX_FILE_SIZE) {
      setError('File is too large. Maximum size is 10MB.');
      return;
    }

    setFile(selectedFile);
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const resetState = () => {
    setFile(null);
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    if (file) {
      onCheckPhoto(file);
    }
  };

  return (
    <div className="upload-section">
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {preview ? (
        <div className="preview-container">
          <img src={preview} alt="Preview" className="preview-image" />
        </div>
      ) : (
        <div 
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={handleUploadClick}
        >
          <UploadCloud className="upload-icon" />
          <div className="upload-text">Upload your passport photo</div>
          <div className="upload-subtext">JPG or PNG, max 10MB</div>
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/jpeg, image/png, image/jpg" 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
          />
        </div>
      )}

      <button 
        className="btn-primary" 
        onClick={preview ? handleSubmit : handleUploadClick}
        disabled={loading}
      >
        {preview ? 'Check Photo' : 'Upload Image'}
      </button>
      
      {preview && (
        <button className="reset-btn" onClick={resetState} style={{ marginTop: '1rem' }}>
          <RefreshCw size={16} /> Choose a different photo
        </button>
      )}
    </div>
  );
};
