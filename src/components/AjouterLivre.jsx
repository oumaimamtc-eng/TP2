import React, { useState } from 'react';

export default function AjouterLivre({ onAdd, onClose ,books}) {
const [titre, setTitre] = useState('');
const [auteur, setAuteur] = useState('');
const [annee, setAnnee] = useState('');
const [genre, setGenre] = useState('Classic');
const [note, setNote] = useState('');

function validate() {
if (!titre.trim())return false;
if (!auteur.trim()) return false;
const y = Number(annee);
if (!annee || isNaN(y)) return false;
else if (y <= 1500) return false;
const r = Number(note);
if (!note || isNaN(r)) return false;
else if (r < 1 || r > 5) return false;
if (!genre) return false;
}


function handleSubmit(e) {
e.preventDefault();
if (!validate()){
const newBook = {
id: Date.now(),
title: titre.trim(),
author: auteur.trim(),
publicationYear: Number(annee),
genre,
rating: Number(note)
};
onAdd(newBook);
setTitre(''); setAuteur(''); setAnnee(''); setGenre('Classic'); setNote('');
}}
function handleReset() {
setTitre(''); setAuteur(''); setAnnee(''); setGenre('Classic'); setNote('');
}
return (
<form className="ajouter-form" onSubmit={handleSubmit}>
<div className="row">
<label>Titre</label>
<input value={titre} onChange={e => setTitre(e.target.value)} />
</div>
<div className="row">
<label>Auteur</label>
<input value={auteur} onChange={e => setAuteur(e.target.value)} />
</div>
<div className="row">
<label>Année de publication</label>
<input type="number" value={annee} onChange={e => setAnnee(e.target.value)} />
</div>
<div className="row">
<label>Genre</label>
<select value={genre} onChange={e => setGenre(e.target.value)}>
{books.map(g => <option key={g} value={g.genre}>{g.genre}</option>)}
</select>
</div>
<div className="row">
<label>Note (1-5)</label>
<input type="number" value={note} onChange={e => setNote(e.target.value)} min="1" max="5" step="0.1" />
</div>
<div className="form-actions">
<button type="submit">Ajouter</button>
<button type="button" onClick={handleReset}>Réinitialiser</button>
<button type="button" onClick={onClose}>Fermer</button>
</div>
</form>
);
}