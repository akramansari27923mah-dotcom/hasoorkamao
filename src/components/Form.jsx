import { useState } from 'react'
import { getFirestore, addDoc, collection } from 'firebase/firestore'
import fireStoreConfigApp from '../util/firestore-Config'
const db = getFirestore(fireStoreConfigApp)
import swal from 'sweetalert2'

const Form = () => {
    const [formValue, setFormValue] = useState({
        fullname: '',
        age: '',
        address: '',
        phone: '',
        instagram: '',
        photo: '',
        choosed: ''
    })

    const handelSubmit = async (e) => {
        try {
            e.preventDefault()
            await addDoc(collection(db, 'Contestant'), formValue)
            new swal({
                icon: 'success',
                title: 'Form Submited'
            })
        }
        catch (err) {
            console.log(err.message);

        }
    }

    const handelInput = (e) => {
        const input = e.target
        const value = input.value
        const key = input.name
        setFormValue({
            ...formValue,
            [key]: value
        })
    }

    return (
        <div className=' w-full bg-gray-100 min-h-screen flex justify-center items-center flex-col py-8'>
            <h1 className='text-3xl font-bold mb-2'>Haso Or Kamao</h1>

            <div className='md:w-6/12 mx-auto shadow-lg bg-white'>
                <img src="thumbnail.jpeg"
                    className='w-full h-40 object-cover  object-[25%_20%]'
                />
                <form className='md:p-8 p-3 flex flex-col gap-y-5' onSubmit={handelSubmit}>

                    <div className='flex flex-col justify-center gap-y-1'>
                        <label className='font-semibold'>Name
                            {
                                formValue.fullname.length >= 8 ?
                                    <span className='text-green-600'>*</span>
                                    :
                                    <span className='text-rose-600'>*</span>
                            }
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.fullname}
                            type="text"
                            name='fullname'
                            required
                            placeholder='Enter your fullname'
                            className='outline-none py-2 border border-gray-300 pl-2 rounded focus:border-black'
                        />
                    </div>

                    <div className='flex flex-col justify-center gap-y-1'>
                        <label className='font-semibold'>
                            Age
                            {
                                formValue.age.length === 0 ?
                                    <span className='text-rose-600'>*</span>
                                    :
                                    <span className='text-green-600'>*</span>
                            }
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.age}
                            type="text"
                            name='age'
                            required
                            placeholder='Enter your Age'
                            className='outline-none py-2 border border-gray-300 pl-2 rounded focus:border-black'
                        />
                    </div>
                    <div className='flex flex-col justify-center gap-y-1'>
                        <label className='font-semibold'>Address

                            {
                                formValue.address.length >= 8 ?
                                    <span className='text-green-600'>*</span>
                                    :
                                    <span className='text-rose-600'>*</span>
                            }
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.address}
                            type="text"
                            name='address'
                            required
                            placeholder='Enter your Address'
                            className='outline-none py-2 border border-gray-300 pl-2 rounded focus:border-black'
                        />
                    </div>

                    <div className='flex flex-col justify-center gap-y-1'>
                        <label className='font-semibold'>Phone No

                            {
                                formValue.phone.length >= 8 ?
                                    <span className='text-green-600'>*</span>
                                    :
                                    <span className='text-rose-600'>*</span>
                            }
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.phone}
                            type="number"
                            name='phone'
                            required
                            placeholder='Enter your Phone No'
                            className='outline-none py-2 border border-gray-300 pl-2 rounded focus:border-black'
                        />
                    </div>

                    <div className='flex flex-col justify-center gap-y-1'>
                        <label className='font-semibold'>Instagram url
                            {
                                formValue.instagram.length >= 8 ?
                                    <span className='text-green-600'>*</span>
                                    :
                                    <span className='text-rose-600'>*</span>
                            }
                        </label>
                        <input
                            onChange={handelInput}
                            value={formValue.instagram}
                            type="text"
                            name="instagram"
                            required
                            placeholder="Enter your Instagram I'd "
                            className='outline-none py-2 border border-gray-300 pl-2 rounded focus:border-black'
                        />
                    </div>

                    <div className='flex flex-col'>
                        <label className='font-semibold'>Choose anyone
                            {
                                formValue.choosed === '' ?
                                    <span className='text-rose-600'>*</span>
                                    :
                                    <span className='text-green-600'>*</span>
                            }
                        </label>
                        <select
                            className='outline-none border border-gray-300 py-2
                          rounded ' required onChange={handelInput} name='choosed'>
                            <option disabled>Choose anyone</option>
                            <option value='Comedian'>Comedian</option>
                            <option value='Roasting'>Roasting</option>
                            <option value='Stand up comedy'>Stand up comedy</option>
                        </select>
                    </div>

                    <div className='flex flex-col justify-center gap-y-1'>
                        <label className='font-semibold'>uploaded photo

                            {
                                formValue.photo === '' ?
                                    <span className='text-rose-600'>*</span>
                                    :
                                    <span className='text-green-600'>*</span>
                            }
                        </label>
                        <input
                            onChange={handelInput}
                            type="file"
                            name='photo'
                            required
                            placeholder='Enter your fullname'
                            className='outline-none py-2 border border-gray-300 pl-2 rounded focus:border-black'
                        />
                    </div>

                    <button
                        disabled={
                            formValue.fullname == '' ||
                            formValue.address == '' ||
                            formValue.age == '' ||
                            formValue.choosed == '' ||
                            formValue.instagram == '' ||
                            formValue.phone == '' ||
                            formValue.photo == ''
                        }
                        className='bg-indigo-600 py-2 disabled:opacity-80 disabled:cursor-no-drop cursor-pointer text-white rounded mt-5'>sumbit</button>
                </form>
            </div>

        </div>
    )
}

export default Form