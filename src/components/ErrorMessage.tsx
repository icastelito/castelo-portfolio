interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="error">
      <strong>Erro:</strong> {message}
    </div>
  );
};

export default ErrorMessage;
