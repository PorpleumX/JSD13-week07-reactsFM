import meowMeow from '../assets/meowMeow.jpg'
export default function Section() {
  return (
    <section className=" gap-4 p-5 bg-amber-100 flex ">
      <ul className="list-inside list-disc flex-1">
        <span className="font-semibold">IMG responsive:</span>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <img src={meowMeow}/>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKAJOBch0PXgm7grPHjDyPNuuy2o7-akMCIbNnnTZBPw&s=10"/>
          <img src="rov.png"/>
          <img src={meowMeow}/>
          <img src={meowMeow}/>
          <img src={meowMeow}/>
          <img src={meowMeow}/>
          <img src={meowMeow}/>
          <img src={meowMeow}/>
          
        </div>
      </ul>
    </section>
  );
}
