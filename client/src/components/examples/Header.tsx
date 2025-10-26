import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header 
      onLogout={() => console.log('Logged out')} 
      onAccountManagement={() => console.log('Account management')}
    />
  );
}
