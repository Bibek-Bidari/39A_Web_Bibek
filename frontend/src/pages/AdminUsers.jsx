// This file is just a place holder making a proper 
import Container from "../components/layout/Container"
export default function AdminUsers(){
    return (
        <Container className="py-12">
            <h1 className="text-3xl font-bold text-gray-900">Admin Users Page</h1>
            <p className="mt-4 text-gray-600">This page is only accessible to admin users.</p>
        </Container>
    );
}