function Home() {
    return (
        //usa <> </> Pois o return identifica tudo como único, e não quebra
        <>
            <div className="bg-emerald-50 flex justify-center ">
                <div className="container grid grid-cols-2 text-black">
                    <div className="flex flex-col gap-4 items-center justify-center py-4">     
                        <h2 className="text-5xl font-bold">
                            Seja Bem Vindo!
                        </h2>
                        <p className="text-2xl"> 
                           O que desejas fazer?
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <img src="https://res.cloudinary.com/dtof53opg/image/upload/v1778853217/SAFARMNA_y3xaiw.png" alt="South America Farma" className="w-3/4">
                        </img>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home