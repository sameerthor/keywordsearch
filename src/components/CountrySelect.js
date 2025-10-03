'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import styles from './CountryDropDown.module.css';


const options = [
  { value: 'english / US', label: 'English / US', image: '/images/us.svg' },
  { value: 'English/India', label: 'English/India', image: '/images/india.svg' },
];

export default function CustomSelect() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);
  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.selectWrapper} ref={dropdownRef}>
      <div className={styles.formControl} onClick={toggleDropdown}>
        <div className={styles.selectedContent}>
          <Image src={selected.image} alt={selected.label} width={20} height={20} />
          <span>{selected.label}</span> 
        </div>
        <span className={styles.arrow}>
          {isOpen ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M18 15L12 9L6 15" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 9L12 15L18 9" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </span>
      </div>
      

      {isOpen && (
        <ul className={styles.optionsList}>
          <li>
              <div className='searchCountry'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                    <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"/>
                </svg>
                <input type="text" className='form-control' placeholder='search country' />
              </div>
          </li>
          {options.map((option) => (
            <li
              key={option.value}
              className={styles.option}
              onClick={() => handleSelect(option)}
            > 
              <Image className='me-4' src={option.image} alt={option.label} width={20} height={20} />
              <span>{option.label}</span>
            </li>
            
          ))}
        </ul>
      )}
    </div>
  );
}
