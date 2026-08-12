"use client";
 
import { TestCard } from "./components/TestCard";
 
export default function Home(){
  return(
     <div>
     <TestCard className="bg-red-600" name="Spider-Man" type="Superhero" level="100" imge="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4_uSWwlUgJYHT7QB5d14KIvtrVI9e5eQP4VqYEtgUPg&s=10"/>
     <TestCard className="bg-blue-600" name="iron man" type="Superhero" level="100" imge="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqQgDPz5gO_PEWFAM-MD3y_P0tbxwoqVaYw7-dU-kjkg&s=10"/>
     <TestCard className="bg-black-600" name="Doom" type="Superhero" level="1000" imge="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCkq3GTEtxiaBqxJR_mXWek3DUWaI4FOxj2B4jMwj6mg&s"/>
     </div>
  )
  
  }