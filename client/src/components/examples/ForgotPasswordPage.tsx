import ForgotPasswordPage from '../../pages/ForgotPasswordPage';

export default function ForgotPasswordPageExample() {
  return <ForgotPasswordPage onBackToLogin={() => console.log('Back to login')} />;
}
