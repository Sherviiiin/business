import AddBusinessForm from "../components/AddBusinessForm ";
import Footer from "../components/Footer";
import Header from "../components/Header";

const AddBusiness = () => {
    return(
        <div className="flex flex-col min-h-screen">
            <Header />
             <hr className="my-4 border-gray-300 w-full" />

            <main className="flex-grow min-h-screen">
                <AddBusinessForm />
            </main>
            <Footer />
        </div>

    )    
}; 
export default AddBusiness;