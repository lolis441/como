import { Link } from 'react-router-dom';

const TestNavigation = () => {
  return (
    <div style={{ padding: '20px', background: 'white', margin: '20px' }}>
      <h2>Navigation Test</h2>
      <p>Test these links:</p>
      <Link to="/login" style={{ display: 'block', margin: '10px', padding: '10px', background: 'blue', color: 'white', textDecoration: 'none' }}>
        Go to Login
      </Link>
      <Link to="/register" style={{ display: 'block', margin: '10px', padding: '10px', background: 'green', color: 'white', textDecoration: 'none' }}>
        Go to Register
      </Link>
    </div>
  );
};

export default TestNavigation;
