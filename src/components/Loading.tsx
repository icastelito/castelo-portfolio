interface LoadingProps {
  message?: string;
}

const Loading = ({ message = "Carregando..." }: LoadingProps) => {
  return (
    <div className="loading">
      <div>
        <div className="spinner"></div>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default Loading;
