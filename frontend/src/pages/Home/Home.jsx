import Header from '../../components/Header'
import SpecialityMenu from '../../components/SpecialityManu'
import TopDoctors from '../../components/TopDoctors'
import Banner from '../../components/Banner'

const Home = () => {
  return (
    <div>
      <Header />
      <SpecialityMenu />
      <TopDoctors />
      <Banner/>
    </div>
  )
}

export default Home