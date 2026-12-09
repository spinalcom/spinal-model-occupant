"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/* eslint-disable @typescript-eslint/no-explicit-any */
const spinal_env_viewer_graph_service_1 = require("spinal-env-viewer-graph-service");
const CONSTANTS = __importStar(require("../constants"));
const OccupantModel_1 = __importDefault(require("../models/OccupantModel"));
class OccupantService {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    constructor() { }
    // #region CONTEXT
    /**
     * This method retrieves all the contexts in the graph and returns them as an array of SpinalNode.
     * @return {*}  {Promise<SpinalNode<any>[]>}
     * @memberof OccupantService
     */
    async getContexts() {
        const graph = spinal_env_viewer_graph_service_1.SpinalGraphService.getGraph();
        const contexts = await graph.getChildren();
        return contexts.filter((context) => {
            return context.getType().get() === CONSTANTS.CONTEXT_TYPE;
        });
    }
    async getContext(contextName) {
        const contexts = await this.getContexts();
        if (!contexts)
            return undefined;
        return contexts.find((context) => context.getName().get() === contextName);
    }
    async createOrGetContext(contextName) {
        const alreadyExists = await this.getContext(contextName);
        if (alreadyExists && alreadyExists.getType().get() != CONSTANTS.CONTEXT_TYPE) {
            throw new Error(`Context ${contextName} is not of type ${CONSTANTS.CONTEXT_TYPE}`);
        }
        if (alreadyExists) {
            console.warn(`Context ${contextName} already exists`);
            return alreadyExists;
        }
        return await spinal_env_viewer_graph_service_1.SpinalGraphService.addContext(contextName, CONSTANTS.CONTEXT_TYPE, undefined);
    }
    // #endregion CONTEXT
    // #region OCCUPANT
    async addOccupant(occupantInfo, contextName) {
        occupantInfo.type = CONSTANTS.OCCUPANT_TYPE;
        //const entityModel = new EntityModel(entityInfo);
        const context = await this.getContext(contextName);
        if (!context) {
            throw new Error(`Context ${contextName} not found`);
        }
        const occupantModel = new OccupantModel_1.default(occupantInfo);
        const occupantNode = new spinal_env_viewer_graph_service_1.SpinalNode(occupantInfo.occupantId, CONSTANTS.OCCUPANT_TYPE, occupantModel);
        await context.addChildInContext(occupantNode, CONSTANTS.CONTEXT_OCCUPANT_RELATION, spinal_env_viewer_graph_service_1.SPINAL_RELATION_LST_PTR_TYPE, context);
        return occupantNode;
    }
    async deleteAllOccupants(contextName) {
        const context = await this.getContext(contextName);
        if (!context) {
            throw new Error(`Context ${contextName} not found`);
        }
        const occupants = await context.getChildren();
        for (const occupant of occupants) {
            await occupant.removeFromGraph();
        }
    }
    async deleteOccupant(contextName, occupantId) {
        const context = await this.getContext(contextName);
        if (!context) {
            throw new Error(`Context ${contextName} not found`);
        }
        const occupant = await spinal_env_viewer_graph_service_1.SpinalGraphService.getNode(occupantId);
        if (!occupant) {
            throw new Error(`Occupant ${occupantId} not found`);
        }
        await occupant.removeFromGraph();
        console.log(`Occupant ${occupantId} has been deleted from context ${contextName}`);
    }
    async getOccupants(contextName) {
        const context = await this.getContext(contextName);
        if (!context) {
            throw new Error(`Context ${contextName} not found`);
        }
        const occupants = await context.getChildren();
        return occupants.filter((occupant) => {
            return occupant.getType().get() === CONSTANTS.OCCUPANT_TYPE;
        });
    }
    async getOccupant(contextName, occupantId) {
        const context = await this.getContext(contextName);
        if (!context) {
            throw new Error(`Context ${contextName} not found`);
        }
        const occupants = await context.getChildren();
        return occupants.find((occupant) => occupant.getName().get() === occupantId);
    }
}
exports.default = OccupantService;
//# sourceMappingURL=OccupantService.js.map