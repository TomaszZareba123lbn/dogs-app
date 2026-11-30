import dogs from '../data/dogs.json';
import type { Dog } from '../types/Dog';
import DogCard from '../components/DogCard';

function Dogs() {
    const dogsList: Dog[] = dogs;

    return (
        <main>
            <h1>Rasy psów</h1>

            <section>
                {dogsList.map((dog) => (
                    <DogCard key={dog.id} dog={dog} />
                ))}
            </section>
        </main>
    );
}

export default Dogs;
