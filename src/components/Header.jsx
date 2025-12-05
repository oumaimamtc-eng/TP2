import React from 'react';
import myLogo from './myLogo.jpg'
import petit from './petit.png'

export default function Header() {
return (
<div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
<img src={myLogo} alt="" className='header_img' />
<h1 className='header_title'>
🪄 The Magic Library
</h1>
</div>
);
}