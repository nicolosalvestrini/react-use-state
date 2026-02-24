import { useState } from 'react'
export default function Card(props) {
  const { title, description, id } = props;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div class="card mb-2" key={id}>
      <div class="card-body">
        <a href="#" class={`btn ${isOpen ? "btn-warning" : "btn-primary"}`} onClick={() => {setIsOpen((cureent)=> !cureent)}}>
            {title}
        </a>
        {isOpen && <p class="card-text">{description}</p>}
      </div>
    </div>
  );
}
