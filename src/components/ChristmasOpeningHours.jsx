import '../styles/christmasOpeningHours.css';
import Tree from "../assets/christmas-tree.svg?react"

function ChristmasOpeningHours() {
  return (
    <section className="OpeninghoursSection last">
      <h2 className="">Åpningstider i desember</h2>

      {/* <div className="weeksContainer">
        <div>
          <h3 className="">Uke 50</h3>
          <ul className="">
            <li>Mandag-onsdag: 10-18</li>
            <li>Torsdag & fredag: 10-20</li>
            <li>Lørdag: 10-18</li>
            <li>Søndag: 14-18</li>
          </ul>
        </div>

        <div>
          <h3 className="">Uke 51</h3>
          <ul className="">
            <li>Mandag-fredag: 10-20</li>
            <li>Lørdag: 10-18</li>
            <li>Søndag: 14-18</li>
          </ul>
        </div>

        <div>
          <h3 className="">Uke 52</h3>
          <ul className="">
            <li>Mandag: 10-20</li>
            <li>Tirsdag: 10-18</li>
            <li>Julaften: 10-12</li>
            <li>Torsdag & fredag: Stengt</li>
            <li>Lørdag: 10-16</li>
            <li>Søndag: Stengt</li>
          </ul>
        </div>

        <div>
          <h3 className="">Uke 1</h3>
          <ul className="">
            <li>Mandag & tirsdag: 10-16</li>
            <li>Onsdag: 10-15</li>
            <li>Torsdag: Stengt</li>
            <li>Fredag & lørdag: 10-18</li>
          </ul>
        </div>
      </div> */}
      <p className='p'>
        <span className='bold'>Mandag 14. - lørdag 19.: </span>10:00 - 20:00
      </p>
      <p className='p'>
        <span className='bold'>Søndag 6., 13. og 20. desember:</span> 14:00 - 18:00
      </p>
      <p className='p'>
        <span className='bold'>Lillejulaften: </span>13:00 - 16:00
      </p>
      <p className='p'>
        Vi holder stengt fra 24.12 - 01.01
      </p>
      {/* <p className='p'> I desember har vi åpent fra 10-20 mandag-lørdag. Vi har også åpent 6., 13. og 20. desember fra 14-18
      </p>
       <p className='p'>Lillejulaften fra 13 til 16 </p>
      <p className='p'> Vi holder stengt fra og med julaften til og med 1. januar, og åpner igjen etter nyttår.
      </p> */}

      <p>God jul!</p>
      <Tree className="treeSvg" />
    </section>
  );
}

export default ChristmasOpeningHours