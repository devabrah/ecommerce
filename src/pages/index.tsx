import { NextPageWithLayout } from "@/types";
import Layout from "@/layouts/_layout";



const Home: NextPageWithLayout = () => {
  return (
    <div>
      Home Page
    </div>
  );
}


Home.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout> ;
};

export default Home;
