import React from 'react';
import Button from './components/ui/Button';

const App = () => {
  return (
    <div className="bg-gray-400 min-h-screen w-full">

      <div className='flex '>
        <div className="bg-white w-9/12 mx-auto rounded p-10 font-bold mt-10">
          <h2 className="text-xl mb-6">Reusable Button Component</h2>
          <div className="flex gap-7 flex-wrap">
            <Button theme="primary" size="sm" loading >Register</Button>
            <Button theme="secondary" size="lg">Submit</Button>
            <Button theme="success" size="md">Login</Button>
            <Button theme="warning" size="sm">Contact</Button>
            <Button theme="success" size="lg">Register</Button>
            <Button theme="dark" size="md">Register</Button>
            <Button theme="info" size="lg">Register</Button>
            <Button theme="danger" size="lg">Register</Button>
            <Button theme="dark" size="md">submit</Button>



          </div>
        </div>
      </div>


    </div>
  );
};

export default App;
