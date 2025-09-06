import { Router } from 'express'
import { CubesService } from './cubes.service.js'
import { BadRequestException, NotFoundException } from '../../utils/exceptions.js'
/**
 * Nous créeons un `Router` Express, il nous permet de créer des routes en dehors du fichier `src/index.ts`
 */
const CubesController = Router()

/**
 * Instance de notre service
 */
const service = new CubesService()

/**
 * Trouve tous les animaux
 */
CubesController.get('/:fileName', (req, res) => {

  const fileName = req.params.fileName

  return res
    .status(200)
    .json(service.findAll(fileName))

})

/**
 * Trouve un animal en particulier
 */
CubesController.get('/:id', (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id)) {
    throw new BadRequestException('ID non valide')
  }

  const pet = service.findOne(id)

  if (!pet) {
    throw new NotFoundException('Animal introuvable')
  }

  return res
    .status(200)
    .json(pet)
})

/**
 * Créé un animal
 */
CubesController.post('/', (req, res) => {
  const createdPet = service.create(req.body)

  return res
    .status(201)
    .json(createdPet)
})

/**
 * Mise à jour d'un animal
 */
CubesController.patch('/:id', (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id)) {
    throw new BadRequestException('ID invalide')
  }

  const updatedPet = service.update(req.body, id)

  return res
    .status(200)
    .json(updatedPet)
})

/**
 * Suppression d'un animal
 */
CubesController.delete('/:id', (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id)) {
    throw new BadRequestException('ID invalide')
  }

  return res
    .status(200)
    .json(service.delete(id))
})

/**
 * Créé un animal
 */
CubesController.post('/all/', (req, res) => {
    
  const savedCubes = service.saveAll(req.body.cubes, req.body.fileName)

  return res
    .status(201)
    .json(savedCubes)
})

/**
 * On expose notre controller pour l'utiliser dans `src/index.ts`
 */
export { CubesController }