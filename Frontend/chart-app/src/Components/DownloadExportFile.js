import { saveAs } from 'file-saver';
import axios from 'axios';

const getFilenameFromContentDisposition = (contentDisposition) => {
  const matches = contentDisposition.match(/filename="?([^"]+)"?/);
  return matches ? matches[1] : 'download';
};

const DownloadExportFile = async () => {
    try {
      const response = await axios.get('call-export-script/', {
        responseType: 'blob',
      });
  
      const filename = getFilenameFromContentDisposition(response.headers['content-disposition']);
  
      saveAs(response.data, filename);
  
    } catch (error) {
      console.error('Download error:', error);
    }
  };

export default DownloadExportFile;