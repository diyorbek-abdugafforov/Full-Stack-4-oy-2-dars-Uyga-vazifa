import Card from "./components/Card"

function App() {
  return (
    <div className="supplements">
      <div className="container">
        <h2 className="title">Supplements</h2>

        <div className="cards">
          <Card
            img="/images/biotin.png"
            title="Biotin Gummy Vitamins"
            reviews={53}
            desc="Biotin gummies for thicker hair, stronger nails, better skin, plus other key nutrients"
            tag1="Wild cherry flavor"
            tag2="Gluten free"
            servingSize="1 gummy"
            totalServings="30 servings"
            affordability="$"
            price={16}
          />

          <Card
            img="/images/sleep.png"
            title="Sleep Gummy Vitamins"
            reviews={58}
            desc="Melatonin gummies to help with restless nights so you can get to sleep and wake up feeling refreshed"
            tag1="Moonlit pomegranate flavor"
            tag2="Gluten free"
            servingSize="2 gummies"
            totalServings="30 servings"
            affordability="$"
            price={19}
          />

          <Card
            img="/images/collagen.png"
            title="Collagen Protein Powder"
            reviews={47}
            desc="Complete collagen support for your skin, hair, nails, bones, and joints"
            tag1="100% grass fed"
            tag2="Gluten free"
            servingSize="1 scoop"
            totalServings="30 servings"
            affordability="$$"
            price={27}
          />
        </div>
      </div>
    </div>
  )
}

export default App
