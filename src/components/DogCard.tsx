import type { Dog } from '../types/Dog';
import { Link } from 'react-router';

type DogCardProps = {
    dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
    return (
        <Link to={`/dogs/${dog.id}`} className="dog-card-link">
            <article className="dog-card">
                <h2>{dog.name}</h2>
                <p>Waga: {dog.weight} kg</p>
                <p>Cena: {dog.price} zł</p>
            </article>
        </Link>
    );
}

export default DogCard;
