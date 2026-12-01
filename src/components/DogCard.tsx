
import type { Dog } from '../types/Dog';
import { Link } from 'react-router';

type DogCardProps = {
    dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
    return (
        <Link to={`/dogs/${dog.id}`} className="dog-card-link">
            <article className="dog-card">
                <div className="dog-card-header">
                    <span className="dog-card-label">Rasa psa</span>
                    <span className="dog-card-arrow">↗</span>
                </div>

                <div className="dog-card-content">
                    <h2>{dog.name}</h2>

                    <div className="dog-card-info">
                        <div>
                            <span>Waga</span>
                            <strong>{dog.weight} kg</strong>
                        </div>

                        <div>
                            <span>Cena</span>
                            <strong>{dog.price.toLocaleString('pl-PL')} zł</strong>
                        </div>
                    </div>

                    <p className="dog-card-description">
                        {dog.description}
                    </p>
                </div>
            </article>
        </Link>
    );
}

export default DogCard;
