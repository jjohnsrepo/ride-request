import Feed from "../components/Feed"
import Navbar from "../components/Navbar"

//this fetches the posts as soon as the page is loaded
document.addEventListener("DOMContentLoaded", () => {
  fetch() //this should fetch the url from the .env file
  console.log("DOM is ready!");
});


export default function Home() {
  return (
    <>
      <Navbar />
      <Feed />
    </>
  )
}
