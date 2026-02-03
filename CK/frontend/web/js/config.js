<!-- 
  LAN Configuration Helper
  Load this script FIRST in your HTML files to set proper API URLs
  Usage: <script src="js/config.js"></script>
-->

<script>
  // ========================================
  // 🌐 NETWORK CONFIGURATION
  // ========================================
  
  // Detect if running on LAN or localhost
  const getServerAddress = () => {
    const hostname = window.location.hostname;
    
    // If accessing from localhost/127.0.0.1, use localhost
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'localhost';
    }
    
    // If accessing from an IP address, use that IP
    if (/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
      return hostname;
    }
    
    // Default to the hostname accessed from
    return hostname;
  };
  
  const SERVER_HOST = getServerAddress();
  
  // ========================================
  // API ENDPOINTS
  // ========================================
  window.API_URL = `http://${SERVER_HOST}:5000`;
  window.API_BASE = `http://${SERVER_HOST}:5000/api`;
  window.SOCKET_SERVER = `http://${SERVER_HOST}:5000`;
  
  console.log(`✅ Connected to: ${SERVER_HOST}`);
  console.log(`📡 API URL: ${window.API_URL}`);
</script>
