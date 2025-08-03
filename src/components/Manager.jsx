import React, { useEffect, useState } from "react";
import { useRef } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    let passwordArray;
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    } else {
      passwordArray = [];
    }
  }, []);

  const copyText = (text) =>{

    toast.success('Copied to Clipboard...', {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false, 
      draggable: true,
      progress: undefined,
      theme: "dark",
    });

    navigator.clipboard.writeText(text)
  }

  const showPassword = () => {
    passwordRef.current.type = "password"
    console.log(ref.current.src);
    
    if (ref.current.src.includes("icons/eyecross.png")) {
      ref.current.src = "icons/eye.png";
      passwordRef.current.type = "text"
    } else {
      passwordRef.current.type = "password"
      ref.current.src = "icons/eyecross.png";
    }
  };
   
  const savePassword = () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length>3) {
       setPasswordArray([...passwordArray, {...form, id:uuidv4()}]);
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id:uuidv4()}]));
    console.log([...passwordArray,form]);
    setform({ site: "", username: "", password: "" })
    toast.success('Password added successfully!', {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false, 
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    }
    else{
      toast("Error : Enter a data more than 3 characters")
    }
   

  };

  const deletePassword=(id)=>{
    console.log("deleting password with id",id);
    let  c = confirm("Do You eally want to delete your password")
    if (c) {
      setPasswordArray(passwordArray.filter(item=>item.id !== id))
    localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id !== id)));
    }
     toast.success('Password deleted successfully!', {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false, 
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  }

  const editPassword=(id)=>{
    console.log("editing password with id",id);
    setform(passwordArray.filter(i=>i.id === id)[0])
    setPasswordArray(passwordArray.filter(item=>item.id !== id))
    
  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>

            <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss={false}
                draggable
                pauseOnHover={false}
                theme="dark"
                transition={Bounce}  
              />


      {/* <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-green-50 bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>  */}

       {/* <div class="absolute inset-0 -z-10 h-full w-full bg-green-100 ,linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div class="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div> */}

      <div className="p-2 md:p-0 md:mycontainer min-h-[88vh] mt-10">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">Op /&gt;</span>
        </h1>
        <p className="text-green-900 text-lg text-center">
          Your Own Password Manager
        </p>

        <div className="flex flex-col p-4 text-gray-800 gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter Website URL"
            className="rounded-full border border-green-500  w-full p-4 py-1"
            type="text"
            name="site"
            id="site"
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500  w-full p-4 py-1"
              type="text"
              name="username"
              id="username"
            />

            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full p-4 py-1"
                type="password"
                name="password"
                id="password"
              />
              <span
                className="absolute right-[6px] top-[2px] cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-1"
                  width={30}
                  src="icons/eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex justify-center text-slate-900 items-center font-semibold bg-green-400 hover:bg-green-300 gap-2 rounded-full px-8 py-2 w-fit border border-green-900"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Save Password
          </button>
        </div>

        <div className="passwords">
          <h2 className="font-bold text-2xl py-4">Your PassWords</h2>
          {passwordArray.length === 0 && <div> No Passwords to show</div>}
          { passwordArray.length !== 0 &&
          <table className="table-auto w-full rounded-lg overflow-hidden mb-10">
            <thead className="bg-green-700 text-white font-serif">
              <tr>
                <th className="py-2">Site URL</th>
                <th className="py-2">User Name</th>
                <th className="py-2">Password</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-green-100">
              {passwordArray.map((item,index)=>{
                return <tr key={index}>
                <td className="text-center py-2 border-white">
                  <div className="flex items-center justify-center">
                      <a href={item.site} target="_blank">{item.site}</a>
                          <div className="lordiconcopy cursor-pointer size-5" onClick={()=>{copyText(item.site)}}>
                              <lord-icon
                                style={{"width":"25px","height":"25px","paddingTop":"3px","paddingLeft":"10px" }} 
                                src="https://cdn.lordicon.com/ejurburo.json"
                                trigger="hover">
                            </lord-icon>
                           </div>
                  </div>
                 
                </td>
                <td className="text-center py-2 border-white">
                  <div className="flex items-center justify-center">
                        {item.username}
                       <div className="lordiconcopy cursor-pointer size-5" onClick={()=>{copyText(item.username)}}>
                           <lord-icon
                              style={{"width":"25px","height":"25px","paddingTop":"3px","paddingLeft":"10px" }} 
                              src="https://cdn.lordicon.com/ejurburo.json"
                              trigger="hover">
                            </lord-icon>
                        </div>
                    </div>
                  
                </td>
                <td className="text-center py-2 border-white">
                  <div className="flex items-center justify-center">
                       {item.password}
                      <div className="lordiconcopy cursor-pointer size-5" onClick={()=>{copyText(item.password)}}>
                          <lord-icon
                            style={{"width":"25px","height":"25px","paddingTop":"3px","paddingLeft":"10px" }} 
                            src="https://cdn.lordicon.com/ejurburo.json"
                            trigger="hover">
                        </lord-icon>
                      </div>
                  </div>
                  
                </td>
                
                <td className="justify-center text-center py-2 border-white">
                    <span className="cursor-pointer mx-2" onClick={()=>{deletePassword(item.id)}}>
                      <lord-icon
                          src="https://cdn.lordicon.com/xyfswyxf.json"
                          trigger="hover"
                          style={{"width":"25px","height":"25px"}} >
                      </lord-icon>
                    </span>
                    <span className="cursor-pointer mx-2" onClick={()=>{editPassword(item.id)}}>
                       <lord-icon
                          src="https://cdn.lordicon.com/vysppwvq.json"
                          trigger="hover"
                          stroke="bold"
                          colors="primary:#000000,secondary:#000000"
                          style={{"width":"25px","height":"25px"}}>
                      </lord-icon>
                    </span>
                </td>
                
              </tr>
              })}
              
            </tbody>
          </table>}
        </div>
      </div>
    </>
  );
};

export default Manager;
