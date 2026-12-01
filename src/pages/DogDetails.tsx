
import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import { Link, useParams } from 'react-router';

function DogDetails() {
    const { id } = useParams();

    const dogsList: Dog[] = dogs;
    const dog = dogsList.find((dog) => dog.id === Number(id));

    if (!dog) {
        return (
            <main className="page-shell">
                <h1>Nie znaleziono psa</h1>
                <Link to="/dogs">Powrót do listy ras</Link>
            </main>
        );
    }

    return (
        <main className="page-shell">
            <h1>{dog.name}</h1>
            <p>Waga: {dog.weight} kg</p>
            <p>Cena: {dog.price} zł</p>
            <p>Opis: {dog.description}</p>

            <Link to="/dogs">Powrót do listy ras</Link>
        </main>
    );
}

export default DogDetails;
