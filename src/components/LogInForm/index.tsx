'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserArray } from '@/data/users';
import { useUserContext } from '@/utils/contexts';
import { UserContextType, UserType } from '@/utils/types';
import Image from 'next/image';

const LogInForm = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [userNotFound, setUserNotFound] = useState<boolean>(false);
  
  const { user, setUser } = useUserContext() as UserContextType;
  //const router = useRouter(); //Initialize router

  const handleClick = (e: React.FormEvent) => {
    e.preventDefault();
    
    const loggedInUser: UserType | undefined = UserArray.find(
      (u) => u.name === userInput && u.password === passwordInput
    );

    if (!loggedInUser) {
      setUserNotFound(true);
    
    } else {
      setUserNotFound(false);
      setUser(loggedInUser);
      
      //Redirect to main page after successful login
      //router.push('/'); 
    }
  };

  //if(user) console.log("User is: " + user.name)

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordInput(e.target.value);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center bg-green-950/50 p-10 rounded-2xl shadow-2xl shadow-black backdrop-blur-[3px]">
        <Image
          src="/MEAL-MINT.png"
          className="md:w-[200px] md:h-[200px]"
          width={400}
          height={400}
          alt="MEAL-MINT"
        />

        {userNotFound && (
          <p className="text-red-500 font-bold mt-3">
            Wrong username or password
          </p>
        )}

        <form className="flex flex-col text-white mt-5 w-full">
          <label htmlFor="username">Enter your username</label>
          <input
            className="bg-white text-black text-center"
            type="text"
            id="username"
            onChange={handleUsernameChange}
            value={userInput}
            placeholder="Username"
          />

          <label htmlFor="password" className="mt-3">
            Enter your password
          </label>
          <input
            id="password"
            className="bg-white text-black text-center"
            type="password"
            onChange={handlePasswordChange}
            value={passwordInput}
            placeholder="Password"
          />

          <button
            type="button"
            disabled={userInput === '' || passwordInput === ''}
            onClick={handleClick}
            className="disabled:text-white/50 disabled:bg-green-900/50 bg-green-500 text-white p-4 mt-4 rounded-lg"
          >
            🍴 LogIn 
          </button>
        </form>
      </div>
    </>
  );
};

export default LogInForm;