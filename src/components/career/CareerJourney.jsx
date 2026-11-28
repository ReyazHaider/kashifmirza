import { career } from '../../data/career';
import { CareerCard } from './CareerCard';

export function CareerJourney() {
  return (
    <div className="duo-grid">
      {career.map((item, index) => <CareerCard key={item.title} item={item} index={index} />)}
    </div>
  );
}
