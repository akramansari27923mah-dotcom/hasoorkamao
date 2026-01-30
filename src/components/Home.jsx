import { FaInstagram } from "react-icons/fa6";
import { FaFacebook, FaYoutube, FaUserPlus } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { MdMenu } from "react-icons/md";
import { useNavigate } from 'react-router-dom'
import 'animate.css';
import { useState } from "react";

const Home = () => {
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const navigateForm = () => {

    try {
      setTimeout(() => {
        navigate('/form')
      }, 300)
    }
    catch (err) {
      console.log(err.message);

    }

  }


  return (
    <div className="w-full min-h-screen bg">
      <div className="w-full flex justify-between items-center px-8 py-2 bg ">
        <div className="flex items-center gap-2  animate__animated animate__slideInDown">
          <img src="/thumbnail.jpeg" className="w-10 h-10 object-cover rounded-full" alt="" />
          <label className="text-lg font-semibold bg-linear-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent animate-pulse">hasoorkamao</label>
        </div>
        <nav className="hidden md:block">
          <ul className="flex  gap-6 animate__animated animate__slideInDown">
            <li>
              <a
                target="_blank"
                href="https://www.instagram.com/mohdtanzeel31/">
                <FaInstagram
                  title="Instagram"
                  className="text-pink-600 text-2xl hover:scale-110  transition-all duration-300" />
              </a>
            </li>
            <li>
              <a
                target="_blank"
                href="https://www.youtube.com/@mohdtanzeel31">
                <FaYoutube
                  title="Youtube"
                  className="text-2xl text-red-600 hover:scale-110 transition-all duration-300" />
              </a>
            </li>
            <li>
              <a
                target="_blank"
                href="https://www.facebook.com/share/1AUTJFsjAx/">
                <FaFacebook
                  title="Facebook"
                  className=" text-2xl text-blue-600 hover:scale-110  transition-all duration-300" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:hidden ">
          {
            menu ?
              <IoClose size={25} className="text-white cursor-pointer " onClick={() => setMenu(!menu)} />
              :
              <MdMenu size={25} className="text-white cursor-pointer " onClick={() => setMenu(!menu)} />
          }
        </div>

        {
          menu &&
          <aside className="absolute top-0 left-0 animate__animated animate__slideInLeft h-screen w-50 bg-black/50 z-10">
            <ul className="flex flex-col items-center py-8  gap-6 animate__animated animate__faidIn">
              <li className="bg-pink-300/50 py-2 px-6 rounded-md">
                <a
                  target="_blank"
                  className="flex gap-2 items-center text-white font-semibold text-lg"
                  href="https://www.instagram.com/mohdtanzeel31/">
                  <FaInstagram
                    title="Instagram"
                    className="text-pink-600 mr-2 text-2xl hover:scale-110  transition-all duration-300" />

                  Instagram
                </a>
              </li>
              <li className="bg-red-300/50 py-2 px-8 rounded-md">
                <a
                  target="_blank"
                  className="flex gap-2 items-center text-white font-semibold text-lg"
                  href="https://www.youtube.com/@mohdtanzeel31">
                  <FaYoutube
                    title="Youtube"
                    className="text-2xl  text-red-600 mr-2 hover:scale-110 transition-all duration-300" />

                  Youtube
                </a>
              </li>
              <li className="bg-blue-300/50 py-2 px-8 rounded-md">
                <a
                  target="_blank"
                  className="flex gap-2 items-center text-white font-semibold text-lg"
                  href="https://www.facebook.com/share/1AUTJFsjAx/">
                  <FaFacebook
                    title="Facebook"
                    className=" text-2xl text-blue-600 hover:scale-110  transition-all duration-300" />

                    Facebook
                </a>
              </li>

              <button
                onClick={navigateForm}
                className="px-3 py-2 bg-indigo-500/50 hover:bg-green-500 transition-all duration-300 flex items-center cursor-pointer text-white rounded-md">
                <FaUserPlus className="mr-2" />
                Registration Form
              </button>
            </ul>
          </aside>
        }
      </div>


      <div className="flex justify-center  animate__animated animate__slideInDown animate__slow items-center w-full max-w-2xl mx-auto min-h-146">
        <div className="flex flex-col text-white p-8 justify-center items-center gap-3">
          <img src="/thumbnail.jpeg"
            className="md:rounded-2xl rounded-full md:w-100 md:h-40 w-40 h-40 object-cover"
            alt="" />

          <h1 className="text-2xl font-bold bg-linear-to-r from-pink-500 via-cyan-200 to-blue-500 bg-clip-text text-transparent animate__animated animate__rubberBand">Mic Aapka, Manch Aapka, Aur Inaam Bhi Aapka! </h1>

          <p className="text-md text-gray-200 text-pretty">Kya aap apne jokes se mehfil loot lete hain? Kya aapki roasting mein itna dum hai ki log haste-haste pagal ho jayein? Agar haan, toh "Haso or Kamao" aapka intezar kar raha hai!
            Hum dhoond rahe hain India ke agle comedy stars ko. Chahe aap ek seasoned Standup Comedian ho, ek sharp Roast Artist, ya bas wo dost jo har baat par punchline marta hai—yeh platform sirf aapke liye bana hai.
            Show Mein Kya Khaas Hai?</p>

          <p className="text-sm text-pretty">Apne best sets perform kijiye aur audience ka dil jeetiye.
            The Roasting Zone: Apni haazir-jawabi aur humor se stage par aag lagaiye.
            Unlimited Fun: Pura show funny vibes se bhara hai, jahan serious hona mana hai!
            Jeetiye Cash Rewards: Sirf taaliyan hi nahi, apni comedy se kamao dher saare prizes.
            Registration Kaise Karein?</p>


          <button
            onClick={navigateForm}
            className="px-5 py-2 bg-indigo-500 mt-2 hover:bg-green-500 transition-all duration-300 flex items-center cursor-pointer text-white rounded-md">
            <FaUserPlus className="mr-2" />
            Registration Form
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home

