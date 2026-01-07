import React from 'react'
import {Bookmark} from 'lucide-react'
import Card from './components/card'



export const jobs = [
  {
    id: 1,
    company: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    posted: "5 days ago",
    title: "Senior UI/UX Designer",
    type: "Part time",
    level: "Senior level",
    salary: "$120/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    company: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    posted: "2 days ago",
    title: "Frontend Engineer",
    type: "Full time",
    level: "Mid level",
    salary: "$150/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    company: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    posted: "1 week ago",
    title: "Product Designer",
    type: "Remote",
    level: "Junior level",
    salary: "$90/hr",
    location: "Remote"
  },
  {
    id: 4,
    company: "Netflix",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    posted: "3 days ago",
    title: "UI Engineer",
    type: "Full time",
    level: "Senior level",
    salary: "$180/hr",
    location: "Hyderabad, India"
  },
  {
    id: 5,
    company: "Meta",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy3ZqxYhMdW3qa__685iJWJwGQGhV4VCivoQ&s",
    posted: "1 day ago",
    title: "Product Manager",
    type: "Full time",
    level: "Mid level",
    salary: "$160/hr",
    location: "Gurgaon, India"
  },
  {
    id: 6,
    company: "Adobe",
    logo: "https://i.pinimg.com/736x/7d/3a/a4/7d3aa450915125e7948175e1123a199a.jpg",
    posted: "6 days ago",
    title: "UX Researcher",
    type: "Contract",
    level: "Senior level",
    salary: "$110/hr",
    location: "Noida, India"
  },
  {
    id: 7,
    company: "Spotify",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg",
    posted: "4 days ago",
    title: "Visual Designer",
    type: "Remote",
    level: "Mid level",
    salary: "$95/hr",
    location: "Remote"
  },
  {
    id: 8,
    company: "Uber",
    logo: "https://pngsource.in/assets/thumbnails/Uber-Logo-2018-Pngsource-YH2Z54OP.png",
    posted: "2 weeks ago",
    title: "Interaction Designer",
    type: "Full time",
    level: "Senior level",
    salary: "$140/hr",
    location: "Pune, India"
  }
];


const App = () => {
  return (
    <div className='parent'>
      {jobs.map(function(elem,idx) {


       return <div key={idx}>
          <Card company={elem.company} logo={elem.logo} posted={elem.posted} title={elem.title} type={elem.type} salary={elem.salary} level ={elem.level} location={elem.location}/>
       </div>
      })}
    </div>
  )
}

export default App
