// Gerado por `npm run api:types` a partir do OpenAPI da API. Nao edite.

export interface paths {
    "/api/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Estado da API e do banco de dados */
        get: operations["get_health_api_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/sync-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Ultima sincronizacao com o supervisorio */
        get: operations["get_sync_status_api_sync_status_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Opcoes dos filtros, lidas dos dados */
        get: operations["get_options_api_options_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/consumption/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Totais do periodo e do periodo anterior */
        get: operations["get_summary_api_consumption_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/consumption/series": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Moldes, bateladas e areia por dia, semana, mes ou ano */
        get: operations["get_series_api_consumption_series_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/dosing/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Dosagem por componente no periodo e no periodo anterior */
        get: operations["get_summary_api_dosing_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/dosing/series": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Desvio de um componente ao longo do tempo, por misturador */
        get: operations["get_series_api_dosing_series_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/batches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Bateladas do periodo, da mais recente para a mais antiga */
        get: operations["list_batches_api_batches_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/flow": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Areia de cada misturador para cada moldadora */
        get: operations["get_flow_api_flow_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/consumption/components": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consumo de cada componente ao longo do tempo */
        get: operations["get_component_series_api_consumption_components_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/production/pace": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Ritmo por hora e intervalos sem molde */
        get: operations["get_pace_api_production_pace_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/recipes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Receitas usadas e ajustes feitos nelas */
        get: operations["get_recipes_api_recipes_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/alarms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Totais, areas, ranking, horarios e alarmes sem normalizacao */
        get: operations["get_alarms_api_alarms_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/alarms/series": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Falhas e avisos ao longo do tempo, ou de um alarme so */
        get: operations["get_series_api_alarms_series_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** AlarmAreaDto */
        AlarmAreaDto: {
            /** Area */
            area: string;
            /** Faults */
            faults: number;
            /** Warnings */
            warnings: number;
            /** Fault Minutes */
            fault_minutes: number;
        };
        /**
         * AlarmCellDto
         * @description Falhas somadas naquele dia da semana (1 = segunda) e hora.
         */
        AlarmCellDto: {
            /** Weekday */
            weekday: number;
            /** Hour */
            hour: number;
            /** Faults */
            faults: number;
        };
        /** AlarmPointDto */
        AlarmPointDto: {
            /**
             * Bucket
             * Format: date
             */
            bucket: string;
            /** Faults */
            faults: number;
            /** Warnings */
            warnings: number;
            /** Fault Minutes */
            fault_minutes: number;
        };
        /** AlarmRankDto */
        AlarmRankDto: {
            /** Tag */
            tag: string;
            /** Message */
            message: string;
            /**
             * Kind
             * @enum {string}
             */
            kind: "fault" | "warning";
            /** Area */
            area: string;
            /** Occurrences */
            occurrences: number;
            /** Minutes */
            minutes: number;
            /** Typical S */
            typical_s: number | null;
            /**
             * Last At
             * Format: date-time
             */
            last_at: string;
        };
        /** AlarmSeriesDto */
        AlarmSeriesDto: {
            /**
             * Granularity
             * @enum {string}
             */
            granularity: "day" | "week" | "month" | "year";
            /** Points */
            points: components["schemas"]["AlarmPointDto"][];
        };
        /**
         * AlarmTotalsDto
         * @description `flickers` sao os que ligam e desligam no mesmo segundo; ficam fora dos demais numeros.
         */
        AlarmTotalsDto: {
            period: components["schemas"]["PeriodDto"];
            /** Faults */
            faults: number;
            /** Warnings */
            warnings: number;
            /** Flickers */
            flickers: number;
            /** Fault Minutes */
            fault_minutes: number;
        };
        /** AlarmsDto */
        AlarmsDto: {
            current: components["schemas"]["AlarmTotalsDto"];
            previous: components["schemas"]["AlarmTotalsDto"];
            /** Areas */
            areas: components["schemas"]["AlarmAreaDto"][];
            /** Ranking */
            ranking: components["schemas"]["AlarmRankDto"][];
            /** Cells */
            cells: components["schemas"]["AlarmCellDto"][];
            /** Open */
            open: components["schemas"]["OpenAlarmDto"][];
        };
        /** BatchResponse */
        BatchResponse: {
            /** Source Id */
            source_id: number | null;
            /** Mixer */
            mixer: string;
            /** Machine */
            machine: string | null;
            /** Recipe */
            recipe: string | null;
            /** Started At */
            started_at: string | null;
            /** Finished At */
            finished_at: string | null;
            /** Sand Actual */
            sand_actual: number | null;
            /** Sand Target */
            sand_target: number | null;
            /** Bentonite Actual */
            bentonite_actual: number | null;
            /** Bentonite Target */
            bentonite_target: number | null;
            /** Imported Bentonite Actual */
            imported_bentonite_actual: number | null;
            /** Imported Bentonite Target */
            imported_bentonite_target: number | null;
            /** Coal Actual */
            coal_actual: number | null;
            /** Coal Target */
            coal_target: number | null;
            /** Dextrin Actual */
            dextrin_actual: number | null;
            /** Dextrin Target */
            dextrin_target: number | null;
            /** Water Actual */
            water_actual: number | null;
            /** Water Target */
            water_target: number | null;
        };
        /** BatchesPageResponse */
        BatchesPageResponse: {
            /** Items */
            items: components["schemas"]["BatchResponse"][];
            /** Total */
            total: number;
            /** Page */
            page: number;
            /** Page Size */
            page_size: number;
        };
        /** ComponentDosingResponse */
        ComponentDosingResponse: {
            /** Component */
            component: string;
            /** Name */
            name: string;
            /** Unit */
            unit: string;
            /** Total */
            total: number;
            /** Batches */
            batches: number;
            /** Ignored Readings */
            ignored_readings: number;
            /** Compared Batches */
            compared_batches: number;
            /** Average Target */
            average_target: number | null;
            /** Average Actual */
            average_actual: number | null;
            /** Deviation Pct */
            deviation_pct: number | null;
            /** Low Deviation Pct */
            low_deviation_pct: number | null;
            /** High Deviation Pct */
            high_deviation_pct: number | null;
            /** Excess */
            excess: number | null;
        };
        /** ComponentPointDto */
        ComponentPointDto: {
            /**
             * Bucket
             * Format: date
             */
            bucket: string;
            /** Machine */
            machine: string;
            /** Component */
            component: string;
            /** Total */
            total: number;
        };
        /** ComponentSeriesDto */
        ComponentSeriesDto: {
            /**
             * Granularity
             * @enum {string}
             */
            granularity: "day" | "week" | "month" | "year";
            /** Points */
            points: components["schemas"]["ComponentPointDto"][];
        };
        /** ConsumptionPointResponse */
        ConsumptionPointResponse: {
            /**
             * Bucket
             * Format: date
             */
            bucket: string;
            /** Machine */
            machine: string;
            /** Molds */
            molds: number;
            /** Batches */
            batches: number;
            /** Sand Kg */
            sand_kg: number;
        };
        /** ConsumptionSeriesResponse */
        ConsumptionSeriesResponse: {
            /**
             * Granularity
             * @enum {string}
             */
            granularity: "day" | "week" | "month" | "year";
            /** Points */
            points: components["schemas"]["ConsumptionPointResponse"][];
        };
        /** ConsumptionSummaryResponse */
        ConsumptionSummaryResponse: {
            current: components["schemas"]["PeriodTotalsResponse"];
            previous: components["schemas"]["PeriodTotalsResponse"];
            /** Comparable */
            comparable: boolean;
        };
        /** DosingPointResponse */
        DosingPointResponse: {
            /**
             * Bucket
             * Format: date
             */
            bucket: string;
            /** Mixer */
            mixer: string;
            /** Compared Batches */
            compared_batches: number;
            /** Deviation Pct */
            deviation_pct: number | null;
        };
        /** DosingSeriesResponse */
        DosingSeriesResponse: {
            /**
             * Granularity
             * @enum {string}
             */
            granularity: "day" | "week" | "month" | "year";
            /** Points */
            points: components["schemas"]["DosingPointResponse"][];
        };
        /** DosingSummaryResponse */
        DosingSummaryResponse: {
            period: components["schemas"]["PeriodResponse"];
            previous_period: components["schemas"]["PeriodResponse"];
            /** Current */
            current: components["schemas"]["ComponentDosingResponse"][];
            /** Previous */
            previous: components["schemas"]["ComponentDosingResponse"][];
        };
        /**
         * FlowLinkDto
         * @description Areia que saiu de um misturador para uma moldadora.
         */
        FlowLinkDto: {
            /** Mixer */
            mixer: string;
            /** Machine */
            machine: string;
            /** Batches */
            batches: number;
            /** Sand Kg */
            sand_kg: number;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /** HealthResponse */
        HealthResponse: {
            /**
             * Api
             * @constant
             */
            api: "up";
            /**
             * Database
             * @enum {string}
             */
            database: "up" | "down";
        };
        /**
         * MachinePaceDto
         * @description Ritmo da moldadora, em segundos entre registros, e o tempo em intervalos sem molde.
         */
        MachinePaceDto: {
            /** Machine */
            machine: string;
            /** Typical Interval S */
            typical_interval_s: number | null;
            /** Slow Interval S */
            slow_interval_s: number | null;
            /** Pauses */
            pauses: number;
            /** Pause Minutes */
            pause_minutes: number;
        };
        /** MachineResponse */
        MachineResponse: {
            /** Name */
            name: string;
            /** Active */
            active: boolean;
        };
        /** MachineTotalsResponse */
        MachineTotalsResponse: {
            /** Machine */
            machine: string;
            /** Molds */
            molds: number;
            /** Batches */
            batches: number;
            /** Sand Kg */
            sand_kg: number;
        };
        /**
         * OpenAlarmDto
         * @description Alarme cuja ultima ocorrencia no periodo nao tem normalizacao gravada.
         */
        OpenAlarmDto: {
            /** Tag */
            tag: string;
            /** Message */
            message: string;
            /**
             * Kind
             * @enum {string}
             */
            kind: "fault" | "warning";
            /** Area */
            area: string;
            /**
             * Started At
             * Format: date-time
             */
            started_at: string;
        };
        /** OptionsResponse */
        OptionsResponse: {
            /** First Date */
            first_date: string | null;
            /** Last Date */
            last_date: string | null;
            /** Machines */
            machines: components["schemas"]["MachineResponse"][];
            /** Mixers */
            mixers: string[];
        };
        /**
         * PaceCellDto
         * @description Media de moldes por hora naquele dia da semana (1 = segunda) e hora.
         */
        PaceCellDto: {
            /** Machine */
            machine: string;
            /** Weekday */
            weekday: number;
            /** Hour */
            hour: number;
            /** Molds Per Hour */
            molds_per_hour: number;
        };
        /** PauseClassDto */
        PauseClassDto: {
            /** Machine */
            machine: string;
            /** From Minutes */
            from_minutes: number;
            /** To Minutes */
            to_minutes: number | null;
            /** Pauses */
            pauses: number;
            /** Minutes */
            minutes: number;
        };
        /**
         * PauseDto
         * @description Intervalo sem molde. `alarm` e a falha mais longa que comecou nele: coincide, nao prova.
         */
        PauseDto: {
            /** Machine */
            machine: string;
            /**
             * Started At
             * Format: date-time
             */
            started_at: string;
            /**
             * Ended At
             * Format: date-time
             */
            ended_at: string;
            /** Minutes */
            minutes: number;
            /** Alarm */
            alarm: string | null;
        };
        /**
         * PeriodDto
         * @description Dias inclusivos, em horario local da fabrica.
         */
        PeriodDto: {
            /**
             * Start
             * Format: date
             */
            start: string;
            /**
             * End
             * Format: date
             */
            end: string;
        };
        /** PeriodResponse */
        PeriodResponse: {
            /**
             * Start
             * Format: date
             */
            start: string;
            /**
             * End
             * Format: date
             */
            end: string;
        };
        /** PeriodTotalsResponse */
        PeriodTotalsResponse: {
            period: components["schemas"]["PeriodResponse"];
            /** Active Days */
            active_days: number;
            /** Machines */
            machines: components["schemas"]["MachineTotalsResponse"][];
        };
        /** ProductionPaceDto */
        ProductionPaceDto: {
            /** Machines */
            machines: components["schemas"]["MachinePaceDto"][];
            /** Cells */
            cells: components["schemas"]["PaceCellDto"][];
            /** Classes */
            classes: components["schemas"]["PauseClassDto"][];
            /** Longest */
            longest: components["schemas"]["PauseDto"][];
        };
        /** RecipeChangeDto */
        RecipeChangeDto: {
            /**
             * Changed At
             * Format: date-time
             */
            changed_at: string;
            /** Recipe */
            recipe: string;
            /** Mixer */
            mixer: string;
            /** Parameter */
            parameter: string;
            /** Before */
            before: number;
            /** After */
            after: number;
        };
        /**
         * RecipeDto
         * @description Uso de uma receita num misturador, com o ajuste mais recente do periodo.
         */
        RecipeDto: {
            /** Recipe */
            recipe: string;
            /** Mixer */
            mixer: string;
            /** Batches */
            batches: number;
            /**
             * Last Used At
             * Format: date-time
             */
            last_used_at: string;
            /** Typical Cycle S */
            typical_cycle_s: number | null;
            /** Sand */
            sand: number | null;
            /** Bentonite */
            bentonite: number | null;
            /** Imported Bentonite */
            imported_bentonite: number | null;
            /** Coal */
            coal: number | null;
            /** Dextrin */
            dextrin: number | null;
            /** Water */
            water: number | null;
            /** Dry Mix S */
            dry_mix_s: number | null;
            /** Wet Mix S */
            wet_mix_s: number | null;
            /** Discharge S */
            discharge_s: number | null;
        };
        /** RecipesDto */
        RecipesDto: {
            /** Recipes */
            recipes: components["schemas"]["RecipeDto"][];
            /** Changes */
            changes: components["schemas"]["RecipeChangeDto"][];
        };
        /** SyncStatusResponse */
        SyncStatusResponse: {
            /**
             * State
             * @enum {string}
             */
            state: "ok" | "delayed" | "unknown";
            /** Last Success At */
            last_success_at: string | null;
            /** Tables */
            tables: components["schemas"]["SyncTableResponse"][];
        };
        /** SyncTableResponse */
        SyncTableResponse: {
            /** Table */
            table: string;
            /** Last Success At */
            last_success_at: string | null;
            /** Minutes Since Success */
            minutes_since_success: number | null;
            /** Has Error */
            has_error: boolean;
        };
        /** ValidationError */
        ValidationError: {
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
            /** Input */
            input?: unknown;
            /** Context */
            ctx?: Record<string, never>;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    get_health_api_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HealthResponse"];
                };
            };
        };
    };
    get_sync_status_api_sync_status_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SyncStatusResponse"];
                };
            };
        };
    };
    get_options_api_options_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OptionsResponse"];
                };
            };
        };
    };
    get_summary_api_consumption_summary_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsumptionSummaryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_series_api_consumption_series_get: {
        parameters: {
            query: {
                /** @description Sem ela, depende do tamanho do periodo */
                granularity?: ("day" | "week" | "month" | "year") | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsumptionSeriesResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_summary_api_dosing_summary_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DosingSummaryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_series_api_dosing_series_get: {
        parameters: {
            query: {
                /** @description Codigo do componente */
                component?: string;
                /** @description Sem ela, depende do tamanho do periodo */
                granularity?: ("day" | "week" | "month" | "year") | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DosingSeriesResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_batches_api_batches_get: {
        parameters: {
            query: {
                page?: number;
                page_size?: number;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BatchesPageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_flow_api_flow_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FlowLinkDto"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_component_series_api_consumption_components_get: {
        parameters: {
            query: {
                /** @description Sem ela, depende do tamanho do periodo */
                granularity?: ("day" | "week" | "month" | "year") | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ComponentSeriesDto"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_pace_api_production_pace_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProductionPaceDto"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_recipes_api_recipes_get: {
        parameters: {
            query: {
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
                /** @description Moldadora (repetivel); sem ela, as ativas */
                machine?: string[] | null;
                /** @description Misturador (repetivel); sem ele, todos */
                mixer?: string[] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecipesDto"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_alarms_api_alarms_get: {
        parameters: {
            query: {
                /** @description Area (repetivel); sem ela, todas */
                area?: string[] | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AlarmsDto"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_series_api_alarms_series_get: {
        parameters: {
            query: {
                /** @description Area (repetivel); sem ela, todas */
                area?: string[] | null;
                /** @description Codigo do alarme */
                tag?: string | null;
                /** @description Sem ela, depende do tamanho do periodo */
                granularity?: ("day" | "week" | "month" | "year") | null;
                /** @description Primeiro dia, inclusivo (AAAA-MM-DD) */
                start: string;
                /** @description Ultimo dia, inclusivo (AAAA-MM-DD) */
                end: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AlarmSeriesDto"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}
