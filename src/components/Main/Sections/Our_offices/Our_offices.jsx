import React from 'react'
import './Our_offices.css'
import map_photo from '../../../../assets/images/map_photo.jpg'
import geo_map_1 from '../../../../assets/images/map_lamdmark.png'
import geo_map_2 from '../../../../assets/images/map_lamdmark.png'
import geo_map_3 from '../../../../assets/images/map_lamdmark.png'
import geo_map_4 from '../../../../assets/images/map_lamdmark.png'

const Our_offices = ({translations}) => {
    return (
        <div id='container_offices'>
             <h2 id="offices_title">{translations.officesTitle}</h2>
            <div id='bg'>
                <div id='office_card_wrapper'>
                    <img src={map_photo} alt="mp" id='map_photo' />
                    <p className='office_adress'>{translations.officeAddress}</p>
                    <p className='office_adress'>{translations.officeAddressValue}</p>
                    <div id="offices_card__divider"></div>
                    <div id='office_contacts'>
                        <p className='office_phones'>{translations.officePhone} {translations.officePhoneValue}</p>
                        <p className='office_phones'>{translations.officeSchedule} {translations.officeScheduleValue}</p>
                    </div>
                </div>
                <img src={geo_map_1} alt="gm" id='geo_map_1' />
                <img src={geo_map_2} alt="gm" id='geo_map_2' />
                <img src={geo_map_3} alt="gm" id='geo_map_3' />
                <img src={geo_map_4} alt="gm" id='geo_map_4' />
            </div>
        </div>
    )
}

export default Our_offices
