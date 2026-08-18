import IconDisplayer from '../iconDisplayer/IconDisplayer'
import { GLOBAL_ICONS } from '../../globals'

function StudentAction() {
  return (
    <div className='flex flex-col gap-4'>
        <button className='p-5 border-4 rounded-xl border-gray-300 text-gray-400 font-bold capitalize w-72 flex items-center justify-center gap-4 transition-all ease-in hover:text-[#03045E] hover:border-[#03045E] active:scale-75 duration-100'>
            <IconDisplayer Icon={GLOBAL_ICONS["delete"].Icon}/>
            <p>delete this student</p>
        </button>
        <button className='p-5 border-4 rounded-xl border-gray-300 text-gray-400 font-bold capitalize w-72 flex items-center justify-center gap-2 transition-all ease-in hover:text-red-800 hover:border-red-800 active:scale-75 duration-100'>
            <p>download <span className='uppercase'>pdf</span></p>
            <IconDisplayer Icon={GLOBAL_ICONS["download"].Icon}/>
        </button>
    </div>
  )
}

export default StudentAction