class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Normalização para upper case e remoção de vazios
    const person1toys = brinquedosPessoa1.split(',').map(t => t.trim().toUpperCase()).filter(t => t);
    const person2toys = brinquedosPessoa2.split(',').map(t => t.trim().toUpperCase()).filter(t => t);
    const order = ordemAnimais.split(',').map(a => a.trim().toUpperCase()).filter(a => a);

    // Validação adicional: entradas vazias
    if (person1toys.length === 0 || person2toys.length === 0 || order.length === 0) {
      return { erro: 'Entrada inválida' };
    }

    const animais = {
      'REX': { type: 'cão', toys: ['RATO', 'BOLA'] },
      'MIMI': { type: 'gato', toys: ['BOLA', 'LASER'] },
      'FOFO': { type: 'gato', toys: ['BOLA', 'RATO', 'LASER'] },
      'ZERO': { type: 'gato', toys: ['RATO', 'BOLA'] },
      'BOLA': { type: 'cão', toys: ['CAIXA', 'NOVELO'] },
      'BEBE': { type: 'cão', toys: ['LASER', 'RATO', 'BOLA'] },
      'LOCO': { type: 'jabuti', toys: ['SKATE', 'RATO'] },
    };

    const knownToys = new Set(['RATO', 'BOLA', 'LASER', 'NOVELO', 'CAIXA', 'SKATE']);

    // Validação refinada: duplicados e inválidos
    function validateToys(toys) {
      const s = new Set(toys);
      if (s.size !== toys.length) return false; // Duplicados
      return toys.every(t => knownToys.has(t)); // Inválidos
    }
    if (!validateToys(person1toys) || !validateToys(person2toys)) {
      return { erro: 'Brinquedo inválido' };
    }

    // Validação de animais: duplicados e inválidos
    const animalSet = new Set(order);
    if (animalSet.size !== order.length || !order.every(a => animais[a])) {
      return { erro: 'Animal inválido' };
    }

    const adopted1 = [];
    const adopted2 = [];
    const used1 = new Set();
    const used2 = new Set();

    function isSubsequence(need, have) {
      let i = 0;
      for (let toy of have) {
        if (toy === need[i]) {
          i++;
          if (i === need.length) return true;
        }
      }
      return false;
    }

    for (let animal of order) {
      const data = animais[animal];
      let match1 = false, match2 = false;

      if (animal === 'LOCO') {
        match1 = data.toys.every(t => person1toys.includes(t));
        match2 = data.toys.every(t => person2toys.includes(t));
      } else {
        match1 = isSubsequence(data.toys, person1toys);
        match2 = isSubsequence(data.toys, person2toys);
      }

      const candidates = [];
      if (match1) candidates.push(1);
      if (match2) candidates.push(2);

      // Regra 4: se ambos, abrigo
      if (candidates.length === 2) continue;

      // Regra 1 e 2: atribuição única
      if (candidates.length === 1) {
        const p = candidates[0];
        const adopted = p === 1 ? adopted1 : adopted2;
        const used = p === 1 ? used1 : used2;
        let canAssign = true;

        // Regra 5: limite de 3
        if (adopted.length >= 3) canAssign = false;

        // Regra 3: gatos não dividem (sobreposição)
        if (data.type === 'gato' && data.toys.some(t => used.has(t))) canAssign = false;

        // Regra 6: Loco com companhia
        if (animal === 'LOCO' && adopted.length === 0) canAssign = false;

        if (canAssign) {
          adopted.push(animal);
          data.toys.forEach(t => used.add(t));
        }
      }
    }

    // Saída alfabética
    const allAnimais = [...order].sort();

    // Formata "REX" -> "Rex", "FOFO" -> "Fofo"
    const formatName = (name) => name.charAt(0) + name.slice(1).toLowerCase();

    const result = allAnimais.map(animal => {
      const pretty = formatName(animal);
      if (adopted1.includes(animal)) return `${pretty} - pessoa 1`;
      if (adopted2.includes(animal)) return `${pretty} - pessoa 2`;
      return `${pretty} - abrigo`;
    });
    
    return { lista: result };
  }
}

export { AbrigoAnimais };