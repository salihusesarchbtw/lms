import './notificationAndAnnouncementsCard.css'
import Button from '../button/Button'

function notificationAndAnnouncementsCard() {
  return (
    <div className='w-[50%] h-[20rem] rounded-2xl box-border p-5 bg-white'>
      <span className="heading capitalize font-inter text-2xl font-semibold">notification & announcements</span>
      <div className="details mt-10">
        <span className="title capitalize">title</span>
        <hr className='mt-5'/>
        <span className="description capitalize">description</span>
        <hr className='mt-5'/>
        <div className="select mt-5 flex justify-between">
          <span className="selectRecipients capitalize">select recipients</span>
          <div className="radioSelection">
            <label className='mr-5 font-inter font-light'>
              <input type="radio" name='option' value="Student" className='mr-2'/>
              Student
            </label>
            <label className='font-inter font-light '>
              <input type="radio" name="option" value="Teacher" className='mr-2'/>
              Teacher
            </label>
          </div>
        </div>
        <div className="btn mt-5 flex justify-end">
          <Button width={7} padding={2} paddingY={0.7} text='select' className='text-white'/>
        </div>
      </div>
    </div>
  )
}

export default notificationAndAnnouncementsCard