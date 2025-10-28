"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HumiditySensorsModule = void 0;
const common_1 = require("@nestjs/common");
const humidity_sensors_service_1 = require("./humidity-sensors.service");
const humidity_sensors_controller_1 = require("./humidity-sensors.controller");
let HumiditySensorsModule = class HumiditySensorsModule {
};
exports.HumiditySensorsModule = HumiditySensorsModule;
exports.HumiditySensorsModule = HumiditySensorsModule = __decorate([
    (0, common_1.Module)({
        controllers: [humidity_sensors_controller_1.HumiditySensorsController],
        providers: [humidity_sensors_service_1.HumiditySensorsService],
    })
], HumiditySensorsModule);
//# sourceMappingURL=humidity-sensors.module.js.map