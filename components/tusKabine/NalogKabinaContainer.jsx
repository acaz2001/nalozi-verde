import NalogKabinaCard from './NalogKabinaCard'
import React, { useEffect } from 'react';
import { Button } from '../ui/button';
import { Pagination,PaginationContent,PaginationItem,PaginationLink,PaginationNext,PaginationPrevious, } from '../ui/pagination';


function NalogKabinaContainer({nalozi,query,query2, aktivnostDugmeta}) {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [itemsPerPage, setItemsPerPage] = React.useState(10);

    console.log('currentPage', currentPage);
    
    


    const filterNalozi = nalozi.filter((word) => word.stanjeNaloga === 'nijeUradjen')

    const totalPagesForActiveButton = Math.ceil(filterNalozi.length / itemsPerPage);
    const totalPagesForNonActiveButton = Math.ceil(nalozi.length / itemsPerPage);

    if(!aktivnostDugmeta) {

        return (
            <div className='w-full flex flex-col items-center gap-6'>
                <PrikazNeUradjenihNaloga query={query} query2={query2} nalozi={nalozi} currentPage={currentPage} itemsPerPage={itemsPerPage}/>
                <RenderPaginationControls currentPage ={currentPage} itemsPerPage={itemsPerPage} 
                nalozi={nalozi} setItemsPerPage={setItemsPerPage} setCurrentPage={setCurrentPage} 
                aktivnostDugmeta={aktivnostDugmeta} totalPages={totalPagesForNonActiveButton}
                />
            </div>
        )
        
    
    }

    else {
        return (
            <div className='w-full flex flex-col items-center gap-6'>

                <PrikazUradjenihNaloga query={query} query2={query2} filterNalozi= {filterNalozi} currentPage={currentPage} itemsPerPage={itemsPerPage}/>
                <RenderPaginationControls currentPage ={currentPage} itemsPerPage={itemsPerPage} 
                nalozi={nalozi} setItemsPerPage={setItemsPerPage} setCurrentPage={setCurrentPage} 
                aktivnostDugmeta={aktivnostDugmeta} totalPages={totalPagesForActiveButton}
                />
            </div>

        )
    }
        
    

    
}

export default NalogKabinaContainer


function PrikazNeUradjenihNaloga({query,query2,nalozi,currentPage,itemsPerPage}) {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex =startIndex + itemsPerPage;
    const currentItems =nalozi.slice(startIndex, endIndex);

    if (query && !query2 ) {     
            
                const searchCountries1 = Array.isArray(currentItems) ? currentItems.filter((data) => {
                return data.datum.toLowerCase().includes(query.toLowerCase() )   
            }) : [];
                
            return (
                <div className='w-full'>
                    {
                    Array.isArray(currentItems) && searchCountries1.map((nalog) => {
                    return (
                        <NalogKabinaCard key={nalog._id} nalozi={nalog} />      
                    )
                    })}
                </div>
            )
        } 
    
        if (query && query2) {
            const searchCountries = Array.isArray(currentItems) ? currentItems.filter((data) => {
                return data.ime.toLowerCase().includes(query.toLowerCase() && query2.toLowerCase()) ||
                data.datum.toLowerCase().includes(query.toLowerCase() && query2.toLowerCase()) ||
                data.telefon.toString().toLowerCase().includes(query.toLowerCase() && query2.toLowerCase()) ||
                data.ime.toLowerCase().includes(query.toLowerCase() && query2.toLowerCase())
            }) : [];
            
            return (
                <div>
                    {
                    Array.isArray(currentItems) && searchCountries.map((nalog) => {
                    return (
                        <NalogKabinaCard key={nalog._id} nalozi={nalog} />      
                    )
                    })}
                </div>
            )
        }
}

function PrikazUradjenihNaloga({query,query2,filterNalozi,currentPage,itemsPerPage}) {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex =startIndex + itemsPerPage;
    const filterNaloziCurrent = filterNalozi.slice(startIndex, endIndex);

    if (query && !query2 ) {     
            
            const searchCountries1 = Array.isArray(filterNaloziCurrent) ? filterNaloziCurrent.filter((data) => {
            return data.datum.toLowerCase().includes(query.toLowerCase() )   
        }) : [];
            
        return (
            <div className='w-full'>
                {
                Array.isArray(filterNaloziCurrent) && searchCountries1.map((nalog) => {
                return (
                    <NalogKabinaCard key={nalog._id} nalozi={nalog} />      
                )
                })}
            </div>
        )
    } 

    if (query && query2) {
        const searchCountries = Array.isArray(filterNalozi) ? filterNalozi.filter((data) => {
            return data.ime.toLowerCase().includes(query.toLowerCase() && query2.toLowerCase()) ||
            data.datum.toLowerCase().includes(query.toLowerCase() && query2.toLowerCase()) ||
            data.telefon.toString().toLowerCase().includes(query.toLowerCase() && query2.toLowerCase()) ||
            data.ime.toLowerCase().includes(query.toLowerCase() && query2.toLowerCase())
        }) : [];
        
        return (
            <div>
                {
                Array.isArray(filterNalozi) && searchCountries.map((nalog) => {
                return (
                    <NalogKabinaCard key={nalog._id} nalozi={nalog} />      
                )
                })}
            </div>
        )
    }
}

function RenderPaginationControls({currentPage,itemsPerPage,nalozi,setItemsPerPage,setCurrentPage,
    aktivnostDugmeta,totalPages}) {
    // const totalPages = Math.ceil(nalozi.length / itemsPerPage);

    useEffect(()=>{
        setCurrentPage(1)
    },[aktivnostDugmeta])
    

    console.log("TEWS", Array.from({ length: totalPages },
                                (_, i) => (
                                    i
                            )));

     console.log("TEWS2", Math.ceil(nalozi.length / itemsPerPage));                       
    

        function goToNextPage() {
           if(currentPage < totalPages) {
               setCurrentPage(prevPage => prevPage + 1);
           }
        else setCurrentPage((prevPage) => prevPage)
            
        }

        function goToPrevPage() {
            if (currentPage > 1) {
                setCurrentPage(prevPage => prevPage - 1);
            }
           else setCurrentPage((prevPage) => prevPage) 
        }

        function goToSpecificPage(pageNumber) {
            setCurrentPage(pageNumber);
        }

        return (

            <Pagination>
                <PaginationContent className='flex flex-row gap-15'>
                    {totalPages > 1 && 
                        <PaginationItem>
                            <PaginationPrevious onClick={goToPrevPage}
                                aria-disabled={currentPage === 1}
                                text='Nazad'
                            >
                                
                            </PaginationPrevious>
                        </PaginationItem>
                    }
                    <PaginationItem className='flex flex-row gap-3'>
                        <PaginationLink className='flex flex-row gap-1'>
                        {
                            Array.from({ length: totalPages +0.5},
                                (_, i) => (
                                    <Button key={i} className={`cursor-pointer bg-white border text-black border-black hover:bg-black hover:text-white ${currentPage === (i+1) && ' bg-black text-white'}`}
                                        onClick={
                                            () => goToSpecificPage(i + 1)
                                        }>
                                        {i + 1}
                                    </Button>
                            ))
                        }
                        </PaginationLink>
                    </PaginationItem>
                    {totalPages > 1 &&
                    <PaginationItem>
                        <PaginationNext
                            onClick={goToNextPage}
                            disabled={currentPage === totalPages}
                            text='Sledeća'
                        >
                            
                        </PaginationNext>
                    </PaginationItem>
                    }
                </PaginationContent>
            </Pagination>
        );
    }