import React from 'react'
import meals from '../assets/pick-meals-image.png'
import delivery from '../assets/delivery-image.png'
import choose from '../assets/choose-image.png'

const Work = () => {
  let workInfo=[
    {
      image:meals,
      title:"Pick Meals",
      text:"lrem ispoius dolor isit amtet consectetur. maecenea orci et sagittis dulis elementm interduj faiclisi"
    },
    {
      image:choose,
      title:"Choose How Often",
      text:"lrem ispoius dolor isit amtet consectetur. "
    },
    {
      image:delivery,
      title:"Delivery Product",
      text:"lrem ispoius dolor isit amtet consectetur. "
    },

  ]
  return (
    <div className='work-section-container'>
      <div className='work-section-top'>
        <p className='primary-subheading'>Work</p>
        <h1 className='primary-heading'>How it Works</h1>
        <p className='primary-text'>lorem ipsum dolor sit amet consectetrur adupsidit elit rerum tempora sa</p>
      </div>
      <div className='work-section-bottom'>
        {workInfo.map((data)=>{
          return <div className='work-section-info'>
            <div><img src={data.image} alt="" /></div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        })}
      </div>
    </div>
  )
}

export default Work
