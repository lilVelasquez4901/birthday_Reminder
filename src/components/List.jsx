import Person from './Person.jsx';

function List({ people }) {
    return (
        <section>
            {people.map((person) => (
                <Person key={person.id} {...person} />
            ))}
        </section>
    );
}
// List spreads each person with {...person}
// The key on <Person> is where the array is mapped, not inside Person.
export default List;