import LoginForm from "./LoginForm";

const LoginPage = () => {
  return (
    <section className="mt-8 flex items-center justify-center">
      <div className="m-auto bg-white rounded-lg p-5 w-full md:w-2/3">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Login Page</h1>
        <p className="text-sm text-gray-500 mb-6">
          Sign in your account to continue
        </p>
        <LoginForm/>
       
      </div>
    </section>
  );
};

export default LoginPage;