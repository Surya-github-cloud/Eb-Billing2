export const GlobalStyles = `
  :root {
    --primary-color: #0D6EFD;
    --primary-dark-color: #0B5ED7;
    --secondary-color: #6C757D;
    --light-bg-color: #F8F9FA;
    --white-color: #FFFFFF;
    --font-color: #212529;
    --grey-font-color: #6C757D;
    --border-color: #E0E0E0;
    --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    --success-color: #198754;
    --error-color: #DC3545;
    --warning-color: #F59E0B;
    --info-color: #0DCAF0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: 'Poppins', sans-serif;
    background-color: var(--light-bg-color);
    color: var(--font-color);
    overflow-x: hidden;
  }
  #root {
    width: 100vw;
    height: 100vh;
  }
`;
