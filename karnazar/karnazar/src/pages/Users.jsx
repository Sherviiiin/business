import Footer from "../components/Footer";
import Header from "../components/Header";
import UserCard from "../components/UserCard";

const Users = () => {
    return(
        <div className="flex flex-col min-h-screen">
            <Header />
             <hr className="my-4 border-gray-300 w-full" />

            <main className="flex-grow">
            <p className="text-[15px] text-gray-400 ml-10">Manager  {'>'}  Users
            </p>
            <h1 className="font-bold text-[30px] ml-10">Users</h1>

                <UserCard
                username = "username"
                name = "name"
                email = "bardiaakaviani@gmail.com"
                phone = "091111111" />

            </main>
            <Footer />
        </div>
    )
};
export default Users;