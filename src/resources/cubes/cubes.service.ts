import type { Cube } from '../../types/cubes.js'
import { cubes } from '../../data.js'
import { NotFoundException } from '../../utils/exceptions.js'
import fs from 'fs';

export class CubesService {
  /**
   * On copie localement les animaux pour pouvoir insérer, supprimer etc
   */
  cubes: Cube[] = cubes
  // private readonly fs = require('fs');

  /**
   * Trouve tous les animaux
   */
  findAll(fileName: string): Cube[] {

    fs.readFile(fileName, 'utf8', function(err, data) {   
      if (err) throw err;   
      return JSON.parse(data)
    });

    return []

  }

  /**
   * Trouve un animal en particulier
   * @param id - ID unique de l'animal
   */
  findOne(id: number): Cube | undefined {
    return this.cubes.find(cube => cube.id === id)
  }

  /**
   * Met à jour un animal en particulier
   *
   * /!\ Idéalement, il faudrait vérifier le contenu de la requête avant de le sauvegarder.
   *
   * @param cubeData - Un objet correspondant à un animal, il ne contient pas forcément tout un animal. Attention, on ne prend pas l'id avec.
   * @param id - ID unique de l'animal
   */
  update(cubeData: Partial<Cube>, id: number): Cube | undefined {
    const index = this.cubes.findIndex(cube => cube.id === id)

    if (index === -1) {
      throw new NotFoundException('Animal introuvable')
    }

    /* On ne met jamais l'id à jour */
    delete cubeData.id

    this.cubes[index] = { ...this.cubes[index], ...cubeData }
    return this.cubes[index]
  }

  /**
   * Créé un animal
   *
   * /!\ Idéalement, il faudrait vérifier le contenu de la requête avant de le sauvegarder.
   *
   * @param cubeData - Un objet correspondant à un animal. Attention, on ne prend pas l'id avec.
   */
  create(cubeData: Omit<Cube, 'id'>): Cube {
    const newCube: Cube = {
      ...cubeData,
      /* /!\ Ne pas faire ceci dans un vrai projet */
      id: Math.floor(Math.random() * 100)
    }

    this.cubes.push(newCube)
    return newCube
  }

  saveAll(cubesData: Partial<Cube[]>, fileName: string): number {

    fs.writeFile(`./documents/${fileName}.json`, JSON.stringify(cubesData), function (err) {
      if (err) throw err;   
      console.log('Fichier créé !');
    });

    return 0
  }

  /**
   * Suppression d'un animal
   */
  delete(id: number) {
    this.cubes = this.cubes.filter(cube => cube.id !== id)
  }
}
